import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import homepageSource from "../../landing.html?raw";

const homepageTitle = "Digitalivez | Free Income Automation System";
const homepageDescription =
  "Get free access to 70 interactive AI prompts, seven practical modules, and a guided seven-day action plan.";
const homepageStyles = Array.from(
  homepageSource.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi),
  (match) => match[1] ?? "",
).join("\n");
const homepageBody = homepageSource.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? "";
const homepageMarkup = homepageBody.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: homepageTitle },
      { name: "description", content: homepageDescription },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: homepageTitle },
      { property: "og:description", content: homepageDescription },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Digitalivez" },
      { property: "og:url", content: "https://digitalivez.com/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://digitalivez.com/" }],
  }),
  component: Index,
});

function Index() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    const controller = new AbortController();
    const { signal } = controller;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = Array.from(page.querySelectorAll<HTMLElement>(".reveal"));
    let observer: IntersectionObserver | undefined;

    if (!reduceMotion && "IntersectionObserver" in window) {
      page.classList.add("js");
      observer = new IntersectionObserver(
        (entries) => entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer?.unobserve(entry.target);
          }
        }),
        { threshold: 0.1, rootMargin: "0px 0px -10px 0px" },
      );
      reveals.forEach((item) => observer?.observe(item));
    } else {
      reveals.forEach((item) => item.classList.add("in"));
    }

    const toggle = page.querySelector<HTMLButtonElement>("#navToggle");
    const nav = page.querySelector<HTMLElement>("#primaryNav");
    const closeNav = () => {
      toggle?.setAttribute("aria-expanded", "false");
      nav?.classList.remove("is-open");
    };
    toggle?.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      nav?.classList.toggle("is-open", open);
    }, { signal });
    nav?.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) closeNav();
    }, { signal });

    const canvas = page.querySelector<HTMLCanvasElement>("#globeCanvas");
    const stopGlobe = canvas ? initializeGlobe(canvas, reduceMotion) : undefined;

    return () => {
      controller.abort();
      observer?.disconnect();
      stopGlobe?.();
      page.classList.remove("js");
    };
  }, []);

  return (
    <div ref={pageRef} className="digitalivez-home">
      <style>{homepageStyles}</style>
      <div dangerouslySetInnerHTML={{ __html: homepageMarkup }} />
    </div>
  );
}

function initializeGlobe(canvas: HTMLCanvasElement, reducedMotion: boolean): () => void {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
  if (!gl) {
    canvas.classList.add("globe-fallback");
    return () => canvas.classList.remove("globe-fallback");
  }

  const vertexSource = [
    "attribute vec3 aPosition;",
    "attribute vec2 aUv;",
    "uniform float uTime;",
    "varying vec3 vNormal;",
    "varying vec2 vUv;",
    "void main() {",
    "  float angle = uTime * 0.19;",
    "  float c = cos(angle);",
    "  float s = sin(angle);",
    "  vec3 p = aPosition;",
    "  p.x = aPosition.x * c - aPosition.z * s;",
    "  p.z = aPosition.x * s + aPosition.z * c;",
    "  vNormal = normalize(p);",
    "  vUv = aUv;",
    "  gl_Position = vec4(p.x * 0.86, p.y * 0.86, -p.z * 0.48, 1.0);",
    "}",
  ].join("\n");

  const fragmentSource = [
    "precision mediump float;",
    "uniform float uTime;",
    "varying vec3 vNormal;",
    "varying vec2 vUv;",
    "void main() {",
    "  vec3 normal = normalize(vNormal);",
    "  vec3 lightDir = normalize(vec3(-0.36, 0.32, 0.88));",
    "  float light = max(dot(normal, lightDir), 0.0);",
    "  float field = sin(vUv.x * 17.0 + sin(vUv.y * 10.0) * 1.5) + cos(vUv.y * 18.0 + vUv.x * 3.0) * 0.72 + sin((vUv.x + vUv.y) * 27.0) * 0.34 + cos(vUv.x * 47.0 - vUv.y * 29.0) * 0.17;",
    "  float land = smoothstep(0.48, 0.98, field);",
    "  float lonCell = fract(vUv.x * 34.0);",
    "  float latCell = fract(vUv.y * 22.0);",
    "  float lonGrid = 1.0 - smoothstep(0.0, 0.024, min(lonCell, 1.0 - lonCell));",
    "  float latGrid = 1.0 - smoothstep(0.0, 0.024, min(latCell, 1.0 - latCell));",
    "  float grid = max(lonGrid, latGrid) * 0.13;",
    "  float night = smoothstep(-0.3, 0.75, normal.z);",
    "  vec3 ocean = mix(vec3(0.006,0.018,0.038), vec3(0.035,0.12,0.23), 0.34 + light * 0.7);",
    "  vec3 landColor = mix(vec3(0.07,0.20,0.33), vec3(0.34,0.48,0.66), 0.22 + light * 0.72);",
    "  vec3 color = mix(ocean, landColor, land * 0.88);",
    "  color += vec3(0.36,0.49,0.73) * grid;",
    "  float rim = pow(1.0 - max(normal.z, 0.0), 2.4);",
    "  color += vec3(0.18,0.39,0.83) * rim * 0.52;",
    "  float shimmer = 0.96 + 0.04 * sin(uTime * 1.3 + vUv.x * 18.0);",
    "  color *= shimmer * (0.5 + night * 0.75);",
    "  color += vec3(0.34,0.22,0.08) * land * 0.15;",
    "  gl_FragColor = vec4(color, 1.0);",
    "}",
  ].join("\n");

  const compile = (type: number, source: string): WebGLShader | null => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };

  const vertexShader = compile(gl.VERTEX_SHADER, vertexSource);
  const fragmentShader = compile(gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertexShader || !fragmentShader) {
    if (vertexShader) gl.deleteShader(vertexShader);
    if (fragmentShader) gl.deleteShader(fragmentShader);
    canvas.classList.add("globe-fallback");
    return () => canvas.classList.remove("globe-fallback");
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return () => undefined;
  }
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    canvas.classList.add("globe-fallback");
    return () => canvas.classList.remove("globe-fallback");
  }

  const positions: number[] = [];
  const indices: number[] = [];
  const latitudeBands = 54;
  const longitudeBands = 84;
  for (let lat = 0; lat <= latitudeBands; lat += 1) {
    const v = lat / latitudeBands;
    const theta = v * Math.PI;
    for (let lon = 0; lon <= longitudeBands; lon += 1) {
      const u = lon / longitudeBands;
      const phi = u * Math.PI * 2;
      positions.push(
        Math.sin(theta) * Math.cos(phi),
        Math.cos(theta),
        Math.sin(theta) * Math.sin(phi),
        u,
        1 - v,
      );
    }
  }
  for (let lat = 0; lat < latitudeBands; lat += 1) {
    for (let lon = 0; lon < longitudeBands; lon += 1) {
      const first = lat * (longitudeBands + 1) + lon;
      const second = first + longitudeBands + 1;
      indices.push(first, second, first + 1, second, second + 1, first + 1);
    }
  }

  const positionLocation = gl.getAttribLocation(program, "aPosition");
  const uvLocation = gl.getAttribLocation(program, "aUv");
  const timeLocation = gl.getUniformLocation(program, "uTime");
  const vertexBuffer = gl.createBuffer();
  const indexBuffer = gl.createBuffer();
  if (
    positionLocation < 0 || uvLocation < 0 || !timeLocation ||
    !vertexBuffer || !indexBuffer
  ) {
    if (vertexBuffer) gl.deleteBuffer(vertexBuffer);
    if (indexBuffer) gl.deleteBuffer(indexBuffer);
    gl.deleteProgram(program);
    canvas.classList.add("globe-fallback");
    return () => canvas.classList.remove("globe-fallback");
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
  gl.useProgram(program);
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 20, 0);
  gl.enableVertexAttribArray(uvLocation);
  gl.vertexAttribPointer(uvLocation, 2, gl.FLOAT, false, 20, 12);
  gl.enable(gl.DEPTH_TEST);
  gl.disable(gl.CULL_FACE);
  gl.clearColor(0, 0, 0, 0);

  let animationFrame = 0;
  const render = (timestamp: number) => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.floor((canvas.clientWidth || 280) * ratio));
    const height = Math.max(1, Math.floor((canvas.clientHeight || 280) * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(program);
    gl.uniform1f(timeLocation, reducedMotion ? 0 : timestamp / 1000);
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    if (!reducedMotion) animationFrame = window.requestAnimationFrame(render);
  };
  render(0);

  return () => {
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    gl.deleteBuffer(vertexBuffer);
    gl.deleteBuffer(indexBuffer);
    gl.deleteProgram(program);
  };
}
