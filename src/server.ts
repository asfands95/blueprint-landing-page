import "./lib/error-capture";
import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type CloudflareBindings = {
  BREVO_API_KEY?: string;
  ACCESS_TOKEN_SECRET?: string;
};
type AccessSession = { email: string; name: string; expiresAt: number };
type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

const COOKIE = "digitalivez_access";
const SESSION_SECONDS = 60 * 60 * 24 * 30;
const encoder = new TextEncoder();
const decoder = new TextDecoder();
let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (module) => (module.default ?? module) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

function encodeBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function decodeBase64Url(value: string): Uint8Array {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

async function signingKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

async function issueSession(session: AccessSession, secret: string): Promise<string> {
  const payload = encodeBase64Url(encoder.encode(JSON.stringify(session)));
  const signature = new Uint8Array(
    await crypto.subtle.sign("HMAC", await signingKey(secret), encoder.encode(payload)),
  );
  return payload + "." + encodeBase64Url(signature);
}

async function getSession(request: Request, secret?: string): Promise<AccessSession | null> {
  if (!secret) return null;
  const cookiePair = (request.headers.get("Cookie") ?? "")
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(COOKIE + "="));
  if (!cookiePair) return null;

  const token = cookiePair.slice(COOKIE.length + 1);
  const segments = token.split(".");
  if (segments.length !== 2 || !segments[0] || !segments[1]) return null;

  try {
    const valid = await crypto.subtle.verify(
      "HMAC",
      await signingKey(secret),
      decodeBase64Url(segments[1]),
      encoder.encode(segments[0]),
    );
    if (!valid) return null;
    const data = JSON.parse(decoder.decode(decodeBase64Url(segments[0]))) as AccessSession;
    if (
      typeof data.email !== "string" ||
      typeof data.name !== "string" ||
      typeof data.expiresAt !== "number" ||
      data.expiresAt <= Date.now()
    ) return null;
    return data;
  } catch {
    return null;
  }
}

function json(body: unknown, status = 200, extra?: HeadersInit): Response {
  const headers = new Headers(extra);
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("Cache-Control", "private, no-store, max-age=0");
  headers.set("X-Content-Type-Options", "nosniff");
  return new Response(JSON.stringify(body), { status, headers });
}

function cookieFlags(request: Request): string {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return "Path=/; HttpOnly; SameSite=Lax" + secure;
}

async function handleSignup(request: Request, env: CloudflareBindings): Promise<Response> {
  if (request.method !== "POST") {
    return json({ message: "Method not allowed." }, 405, { Allow: "POST" });
  }

  const origin = request.headers.get("Origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return json({ message: "This request could not be verified." }, 403);
  }

  if (!env.BREVO_API_KEY || !env.ACCESS_TOKEN_SECRET || env.ACCESS_TOKEN_SECRET.length < 32) {
    console.error("Signup configuration is incomplete.");
    return json({ message: "Free access is temporarily unavailable. Please try again later." }, 503);
  }

  let input: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 5000) return json({ message: "Please check your details and try again." }, 413);
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid body");
    input = parsed as Record<string, unknown>;
  } catch {
    return json({ message: "Please enter a valid name and email address." }, 400);
  }

  if (typeof input.website === "string" && input.website.trim()) {
    return json({ message: "Please check your details and try again." }, 400);
  }

  const name = typeof input.name === "string" ? input.name.trim().replace(/\s+/g, " ") : "";
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  if (
    name.length < 2 ||
    name.length > 80 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    input.acceptedTerms !== true
  ) {
    return json({ message: "Please enter a valid name and email address, then accept the terms." }, 400);
  }

  try {
    const brevoResponse = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: {
        accept: "application/json",
        "api-key": env.BREVO_API_KEY,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        email,
        attributes: { FIRSTNAME: name },
        updateEnabled: true,
      }),
    });

    if (brevoResponse.status !== 201 && brevoResponse.status !== 204) {
      console.error("Brevo contact creation failed with status " + brevoResponse.status + ".");
      return json({ message: "We couldn't create your access right now. Please try again." }, 502);
    }

    const session: AccessSession = {
      email,
      name,
      expiresAt: Date.now() + SESSION_SECONDS * 1000,
    };
    const token = await issueSession(session, env.ACCESS_TOKEN_SECRET);
    const headers = new Headers({
      "Set-Cookie": COOKIE + "=" + token + "; Max-Age=" + SESSION_SECONDS + "; " + cookieFlags(request),
      "Cache-Control": "private, no-store, max-age=0",
    });
    return json({ ok: true, redirect: "/toolkit" }, 200, headers);
  } catch (error) {
    console.error("Signup request failed.", error);
    return json({ message: "We couldn't create your access right now. Please try again." }, 502);
  }
}

async function handleApi(request: Request, env: CloudflareBindings): Promise<Response> {
  const pathname = new URL(request.url).pathname.replace(/\/+$/, "") || "/";
  if (pathname === "/api/signup") return handleSignup(request, env);

  if (pathname === "/api/session") {
    if (request.method !== "GET") {
      return json({ message: "Method not allowed." }, 405, { Allow: "GET" });
    }
    const session = await getSession(request, env.ACCESS_TOKEN_SECRET);
    if (!session) return json({ ok: false }, 401);
    return json({ ok: true, user: { name: session.name, email: session.email } });
  }

  if (pathname === "/api/logout") {
    if (request.method !== "POST") {
      return json({ message: "Method not allowed." }, 405, { Allow: "POST" });
    }
    const headers = new Headers({
      "Set-Cookie": COOKIE + "=; Max-Age=0; " + cookieFlags(request),
      "Cache-Control": "private, no-store, max-age=0",
    });
    return json({ ok: true }, 200, headers);
  }

  return json({ message: "Not found." }, 404);
}

function privateNoStore(response: Response): Response {
  const headers = new Headers(response.headers);
  headers.set("Cache-Control", "private, no-store, max-age=0");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;
  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) return response;

  console.error(consumeLastCapturedError() ?? new Error("TanStack SSR error: " + body));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const requestUrl = new URL(request.url);
      const requestPath = requestUrl.pathname.replace(/\\/+$/, "") || "/";

      if (requestPath === "/earth-texture.png" && request.method === "GET") {
        const earthResponse = await fetch(
          "https://svs.gsfc.nasa.gov/vis/a000000/a002900/a002915/bluemarble-2048.png",
          { headers: { Accept: "image/png" } },
        );
        if (!earthResponse.ok) {
          return new Response("Earth texture is temporarily unavailable.", {
            status: 502,
            headers: { "Cache-Control": "public, max-age=60" },
          });
        }
        return new Response(earthResponse.body, {
          status: 200,
          headers: {
            "Content-Type": "image/png",
            "Cache-Control": "public, max-age=604800, s-maxage=604800",
            "X-Content-Type-Options": "nosniff",
          },
        });
      }
    try {
      const bindings = (env ?? {}) as CloudflareBindings;
      const url = new URL(request.url);
      const pathname = url.pathname.replace(/\/+$/, "") || "/";

      if (["/api/signup", "/api/session", "/api/logout"].includes(pathname)) {
        return handleApi(request, bindings);
      }

      if (pathname === "/toolkit" && request.method === "GET") {
        const session = await getSession(request, bindings.ACCESS_TOKEN_SECRET);
        if (!session) {
          return new Response(null, {
            status: 302,
            headers: {
              Location: new URL("/signup", request.url).toString(),
              "Cache-Control": "private, no-store, max-age=0",
            },
          });
        }
      }

      if (pathname === "/signup" && request.method === "GET") {
        const session = await getSession(request, bindings.ACCESS_TOKEN_SECRET);
        if (session) {
          return new Response(null, {
            status: 302,
            headers: {
              Location: new URL("/toolkit", request.url).toString(),
              "Cache-Control": "private, no-store, max-age=0",
            },
          });
        }
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      return pathname === "/toolkit" || pathname === "/signup"
        ? privateNoStore(normalized)
        : normalized;
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
