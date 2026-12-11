import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import toolkitHtml from "../assets/income-automation-toolkit.html?raw";

export const Route = createFileRoute("/toolkit")({
  head: () => ({
    meta: [
      { title: "Your Income Automation System | Digitalivez" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ToolkitPage,
});

function ToolkitPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let cancelled = false;

    async function mountToolkit() {
      try {
        const sessionResponse = await fetch("/api/session", {
          credentials: "same-origin",
          cache: "no-store",
        });
        if (!sessionResponse.ok) {
          if (!cancelled) window.location.replace("/signup");
          return;
        }
        const session = await sessionResponse.json() as { ok?: boolean };
        if (!session.ok) {
          if (!cancelled) window.location.replace("/signup");
          return;
        }
        if (cancelled) return;

        const parsed = new DOMParser().parseFromString(toolkitHtml, "text/html");
        const injectedStyles = Array.from(parsed.head.querySelectorAll("style")).map((source) => {
          const style = document.createElement("style");
          style.textContent = source.textContent ?? "";
          document.head.appendChild(style);
          return style;
        });

        const bodyContent = Array.from(parsed.body.childNodes)
          .filter((node) => node.nodeName !== "SCRIPT")
          .map((node) => document.importNode(node, true));
        root.replaceChildren(...bodyContent);

        const runtime = Array.from(parsed.body.querySelectorAll("script"))
          .map((script) => script.textContent ?? "")
          .filter(Boolean)
          .join("\n");
        if (runtime) {
          const script = document.createElement("script");
          script.textContent = `(function () {\n${runtime}\n})();`;
          root.appendChild(script);
        }

        root.dataset.toolkitMounted = "true";
        return () => injectedStyles.forEach((style) => style.remove());
      } catch {
        if (!cancelled) window.location.replace("/signup");
      }
    }

    let removeStyles: (() => void) | undefined;
    void mountToolkit().then((cleanup) => { removeStyles = cleanup; });

    return () => {
      cancelled = true;
      root.replaceChildren();
      removeStyles?.();
      delete root.dataset.toolkitMounted;
    };
  }, []);

  return <div id="toolkit-root" ref={rootRef} tabIndex={-1} className="toolkit-native-shell" aria-busy="true" />;
}
