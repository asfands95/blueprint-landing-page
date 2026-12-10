import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import homepageSource from "../../landing.html?raw";

const homepageTitle = "Digitalivez | Free Income Automation System";
const homepageDescription =
  "Get free access to Digitalivez's interactive Income Automation System: 70 AI prompts, seven practical modules, and a guided seven-day action plan.";
const homepageKeywords =
  "Digitalivez, free AI prompts, income automation system, freelancing, online income, skill to offer, client pipeline, AI business prompts";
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
      { name: "keywords", content: homepageKeywords },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: homepageTitle },
      { property: "og:description", content: homepageDescription },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Digitalivez" },
      { property: "og:url", content: "https://digitalivez.com/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: homepageTitle },
      { name: "twitter:description", content: homepageDescription },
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
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce")).matches;
    const revealItems = Array.from(page.querySelectorAll<HTMLElement>(".reveal"));
    let revealObserver: IntersectionObserver | null = null;

    if (!reduceMotion && "IntersectionObserver" in window) {
      page.classList.add("js");
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              revealObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 },
      );
      revealItems.forEach((item) => revealObserver?.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("in"));
    }

    const navToggle = page.querySelector<HTMLButtonElement>("#navToggle");
    const primaryNav = page.querySelector<HTMLElement>("#primaryNav");
    const closeNav = () => {
      navToggle?.setAttribute("aria-expanded", "false");
      primaryNav?.classList.remove("is-open");
    };

    navToggle?.addEventListener(
      "click",
      () => {
        const open = navToggle.getAttribute("aria-expanded") !== "true";
        navToggle.setAttribute("aria-expanded", String(open));
        primaryNav?.classList.toggle("is-open", open);
      },
      { signal },
    );
    primaryNav?.addEventListener(
      "click",
      (event) => {
        if (event.target instanceof Element && event.target.closest("a")) closeNav();
      },
      { signal },
    );

    const canvas = page.querySelector<HTMLCanvasElement>("#globeCanvas");
    const stopGlobe = canvas ? initializeGlobe(canvas, reduceMotion) : undefined;

    return () => {
      controller.abort();
      revealObserver?.disconnect();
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

function initializeGlobe(canvas: HTMLCanvasElement, reduceMotion: boolean): () => void {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
  if (!gl) {
    canvas.classList.add("globe-fallback");
    return () => canvas.classList.remove("globe-fallback");
  }

  const vertexSource = `
    attribute vec3 aPosition;
    attribute vec2 aUv;
    uniform float uTime;
    varying vec3 vNormal;
    varying vec2 vUv;
    void main() {
      float angle = uTime * 0.19;
      float c = cos(angle);
      float s = sin(angle);
      vec3 p = aPosition;
      p.x = aPosition.x * c - aPosition.z * s;
      p.z = aPosition.x * s + aPosition.z * c;
      vNormal = normalize(p);
      vUv = aUv;
      gl_Position = vec4(p.x * 0.86, p.y * 0.86, -p.z * 0.48, 1.0);
    }
  `;
  const fragmentSource = `
    precision mediump float;
    uniform float uTime;
    varying vec3 vNormal;
    varying vec2 vUv;
    void main() {
      vec3 normal = normalize(vNormal);
      vec3 lightDir = normalize(vec3(-0.36, 0.32, 0.88));
      float light = max(dot(normal, lightDir), 0.0);
      float field = sin(vUv.x * 17.0 + sin(vUv.y * 10.0) * 1.5)
                  + cos(vUv.y * 18.0 + vUv.x * 3.0) * 0.72
                  + sin((vUv.x + vUv.y) * 27.0) * 0.34
                  + cos(vUv.x * 47.0 - vUv.y * 29.0) * 0.17;
      float land = smoothstep(0.48, 0.98, field);
      float lonCell = fract(vUv.x * 34.0);
      float latCell = fract(vUv.y * 22.0);
      float lonGrid = 1.0 - smoothstep(0.0, 0.024, min(lonCell, 1.0 - lonCell));
      float latGrid = 1.0 - smoothstep(0.0, 0.024, min(latCell, 1.0 - latCell));
      float grid = max(lonGrid, latGrid) * 0.13;
      float night = smoothstep(-0.3, 0.75, normal.z);
      vec3 ocean = mix(vec3(0.006, 0.018, 0.038), vec3(0.035, 0.12, 0.23), 0.34 + light * 0.7);
      vec3 continents = mix(vec3(0.07, 0.20, 0.33), vec3(0.34, 0.48, 0.66), 0.22 + light * 0.72);
      vec3 color = mix(ocean, continents, land * 0.88);
      color += vec3(0.36, 0.49, 0.73) * grid;
      float rim = pow(1.0 - max(normal.z, 0.0), 2.4);
      color += vec3(0.18, 0.39, 0.83) * rim * 0.52;
      float shimmer = 0.96 + 0.04 * sin(uTime * 1.3 + vUv.x * 18.0);
      color *= shimmer * (0.5 + night * 0.75);
      color += vec3(0.34, 0.22, 0.08) * land * 0.15;
      gl_FragColor = vec4(color, 1.0);
    }
  `;

  const compileShader = (type: number, source: string): WebGLShader | null => {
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

  const vertexShader = compileShader(gl.VERTEX_SHADER, vertexSource);
  const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertexShader || !fragmentShader) {
    canvas.classList.add("globe-fallback");
    return () => canvas.classList.remove("globe-fallback");
  }

  const program = gl.createProgram();
  if (!program) return () => undefined;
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

  const positionLocation = gl.getAttribLocation(program, "aPosition");
  const uvLocation = gl.getAttribLocation(program, "aUv");
  const timeLoc = gl.getUniformLocation(program, "uTime");
  const vertices = new Float32Array(positions);
  const vbuffer = gl.createBuffer();
  const ibuffer = gl.createBuffer();
  if (!vbuffer || !ibuffer) return () => undefined;
  gl.bindBuffer(gl.ARRAY_BUFFER, vbuffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
  gl.useProgram(program);
  gl.vertexAttribPointer(programLocation, 3, gl.FLOAT,
    false, 5*Float32Array.BYTES_PER_ELEMENT, 0);
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(uvLocation, 2, gl.FLOAT,
    false, 5 * Float32Array.BYTES_PER_ELEMENT, 3 * Float32Array.BYTES_PER_ELEMENT);
  gl.enableVertexAttribArray(uvLocation);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);

  const render = (timestamp: number) => {
    const ratio = window.selection && window.devicePixelRatio ? Math.min(window.devicePixelRatio, 2) : 1;
    const width = Math.max(1, Math.round(canvas.length ? canvas.clientWidth * ratio : 280));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(timeLoc, reduceMotion ? 0 : timestamp / 1000);
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_INT, 0);
    if (!reduceMotion) animationFrame = window.requestAnimationFrame(render);
  };
  render(0);

  const resizeObserver = new ResizeObserver () => {
    if (reduceMotion) render(0);
  });
  resizeObserver.observe(canvas);

  return () => {
    window.cancelAnimationFrame(animationFrame);
    resizeObserver.disconnect();
    gl.deleteBuffer(vbuffer);
    gl.deleteBuffer(ibuffer);
    gl.deleteProgram(program);
  };
}
