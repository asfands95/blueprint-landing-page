import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import homepageSource from "../../landing.html?raw";
import { SiteFooter, SiteHeader } from "./-site-page";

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

const digitalivezStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://digitalivez.com/#organization",
      "name": "Digitalivez",
      "url": "https://digitalivez.com/",
      "logo": "https://digitalivez.com/favicon.ico",
      "sameAs": [
        "https://www.tiktok.com/@digitalivez"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://digitalivez.com/#website",
      "url": "https://digitalivez.com/",
      "name": "Digitalivez",
      "publisher": { "@id": "https://digitalivez.com/#organization" }
    },
    {
      "@type": "SoftwareApplication",
      "name": "Digitalivez Income Automation System",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web",
      "url": "https://digitalivez.com/",
      "description": "A free educational workspace with 70 AI prompts, seven modules, and a seven-day action plan.",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "publisher": { "@id": "https://digitalivez.com/#organization" }
    }
  ]
} as const;

function Index() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const faqItems = Array.from(page.querySelectorAll<HTMLDetailsElement>(".faq-list details"));
    const faqCloseTimers = new Map<HTMLDetailsElement, number>();
    const faqListeners = faqItems.map((item) => {
      const summary = item.querySelector("summary");
      if (!summary) return () => undefined;
      const onSummaryClick = (event: Event) => {
        if (!item.open) return;
        event.preventDefault();
        item.classList.add("is-closing");
        const timer = window.setTimeout(() => {
          item.open = false;
          item.classList.remove("is-closing");
          faqCloseTimers.delete(item);
        }, 620);
        faqCloseTimers.set(item, timer);
      };
      summary.addEventListener("click", onSummaryClick);
      return () => summary.removeEventListener("click", onSummaryClick);
    });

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

    const canvas = page.querySelector<HTMLCanvasElement>("#globeCanvas");
    const stopGlobe = canvas ? initializeGlobe(canvas, reduceMotion) : undefined;

    return () => {
      observer?.disconnect();
      stopGlobe?.();
      faqListeners.forEach((removeListener) => removeListener());
      faqCloseTimers.forEach((timer) => window.clearTimeout(timer));
      faqCloseTimers.clear();
      page.classList.remove("js");
    };
  }, []);

  return (
    <>
      <SiteHeader />
      <div ref={pageRef} className="digitalivez-home">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(digitalivezStructuredData) }} />
        <style>{homepageStyles}</style>
        <div dangerouslySetInnerHTML={{ __html: homepageMarkup }} />
      </div>
      <FloatingActions />
      <SiteFooter />
    </>
  );
}


function FloatingActions() {
  const [expanded, setExpanded] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const update = () => setShowTop(window.scrollY > 360);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const shareUrl = "https://digitalivez.com/";
  const shareText = "Explore the Digitalivez Income Automation System";
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(shareText);

  return (
    <aside className="digitalivez-floating-actions" aria-label="Page actions">
      {showTop && (
        <button
          type="button"
          className="digitalivez-top-button"
          aria-label="Scroll to top"
          title="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m6 14 6-6 6 6" />
          </svg>
        </button>
      )}
      <div className="digitalivez-share-wrap">
        {expanded && (
          <div className="digitalivez-share-menu" aria-label="Share Digitalivez">
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook">
              <span className="share-platform-mark" aria-hidden="true">f</span>
            </a>
            <a href={`https://www.threads.net/intent/post?text=${encodedText}%20${encodedUrl}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Threads">
              <span className="share-platform-mark share-threads-mark" aria-hidden="true">@</span>
            </a>
            <a href={`https://x.com/intent/post?text=${encodedText}&url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X">
              <span className="share-platform-mark share-x-mark" aria-hidden="true">𝕏</span>
            </a>
            <a href={`https://www.pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedText}`} target="_blank" rel="noopener noreferrer" aria-label="Save on Pinterest">
              <span className="share-platform-mark share-pinterest-mark" aria-hidden="true">P</span>
            </a>
            <button type="button" aria-label="Copy website link" onClick={async () => {
              try {
                await navigator.clipboard.writeText(shareUrl);
                setExpanded(false);
              } catch {
                window.prompt("Copy this website link:", shareUrl);
              }
            }}>
              <svg className="share-copy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.07 0l3-3A5 5 0 0 0 13 2.93l-1.72 1.72"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21.07l1.72-1.72"/></svg>
            </button>
          </div>
        )}
        <button
          type="button"
          className="digitalivez-share-toggle"
          aria-expanded={expanded}
          aria-label={expanded ? "Close social sharing options" : "Open social sharing options"}
          title="Share Digitalivez"
          onClick={() => setExpanded((open) => !open)}
        >
          {expanded ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m18 6-12 12M6 6l12 12" /></svg> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="m8.3 10.8 7.4-4.6M8.3 13.2l7.4 4.6" /></svg>}
        </button>
      </div>
    </aside>
  );
}

function initializeGlobe(canvas: HTMLCanvasElement, reducedMotion: boolean): () => void {
  const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const lowMemoryDevice =
    (device.deviceMemory !== undefined && device.deviceMemory <= 4) ||
    navigator.hardwareConcurrency <= 4 ||
    device.connection?.saveData === true ||
    window.matchMedia("(max-width: 700px)").matches;
  const motionLimited = reducedMotion || lowMemoryDevice;
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: !lowMemoryDevice,
    premultipliedAlpha: false,
    powerPreference: lowMemoryDevice ? "low-power" : "default",
  });
  if (!gl) {
    canvas.classList.add("globe-fallback");
    return () => canvas.classList.remove("globe-fallback");
  }

  const vertexSource = [
    "attribute vec3 aPosition;",
    "attribute vec2 aUv;",
    "uniform float uTime;",
    "uniform float uAspect;",
    "uniform float uObjectType;",
    "uniform float uModelScale;",
    "uniform vec3 uBallCenter;",
    "varying vec3 vNormal;",
    "varying vec2 vUv;",
    "varying float vObjectType;",
    "void main() {",
    "  vec3 p = aPosition;",
    "  if (uObjectType < 0.5) {",
    "    float angle = uTime * 0.115;",
    "    float c = cos(angle);",
    "    float s = sin(angle);",
    "    p = vec3(aPosition.x * c + aPosition.z * s, aPosition.y, -aPosition.x * s + aPosition.z * c);",
    "    vNormal = normalize(p);",
    "  } else if (uObjectType > 1.5 && uObjectType < 2.5) {",
    "    p = aPosition * uModelScale + uBallCenter;",
    "    vNormal = normalize(aPosition);",
    "  } else {",
    "    vNormal = normalize(aPosition);",
    "  }",
    "  vUv = aUv;",
    "  vObjectType = uObjectType;",
    "  if (uObjectType > 0.5) p *= 0.72;",
    "  gl_Position = vec4(p.x * 0.92 / uAspect, p.y * 0.92, -p.z * 0.30, 1.0);",
    "}",
  ].join("\n");

  const fragmentSource = [
    "precision mediump float;",
    "uniform sampler2D uEarthTexture;",
    "uniform float uHasTexture;",
    "uniform vec4 uColor;",
    "varying vec3 vNormal;",
    "varying vec2 vUv;",
    "varying float vObjectType;",
    "void main() {",
    "  if (vObjectType < 0.5) {",
    "    vec3 normal = normalize(vNormal);",
    "    vec3 lightDirection = normalize(vec3(-0.38, 0.28, 0.88));",
    "    float diffuse = max(dot(normal, lightDirection), 0.0);",
    "    vec3 surface = texture2D(uEarthTexture, vUv).rgb;",
    "    if (uHasTexture < 0.5) {",
    "      float field = sin(vUv.x * 17.0 + sin(vUv.y * 10.0) * 1.5) + cos(vUv.y * 18.0 + vUv.x * 3.0) * 0.72 + sin((vUv.x + vUv.y) * 27.0) * 0.34;",
    "      float land = smoothstep(0.48, 0.98, field);",
    "      surface = mix(vec3(0.006, 0.025, 0.075), vec3(0.16, 0.37, 0.25), land);",
    "    }",
    "    vec3 color = surface * (0.32 + diffuse * 0.92);",
    "    float atmosphere = pow(1.0 - max(normal.z, 0.0), 2.7);",
    "    color += vec3(0.07, 0.25, 0.72) * atmosphere * 0.78;",
    "    color += vec3(0.18, 0.32, 0.52) * pow(diffuse, 5.0) * 0.12;",
    "    gl_FragColor = vec4(color, 1.0);",
    "  } else if (vObjectType > 2.5) {",
    "    float tailFade = 0.12 + 0.88 * vUv.x;",
    "    gl_FragColor = vec4(uColor.rgb, uColor.a * tailFade);",
    "  } else {",
    "    gl_FragColor = uColor;",
    "  }",
    "}",
  ].join("\n");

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

  const positionLocation = gl.getAttribLocation(program, "aPosition");
  const uvLocation = gl.getAttribLocation(program, "aUv");
  const timeLocation = gl.getUniformLocation(program, "uTime");
  const aspectLocation = gl.getUniformLocation(program, "uAspect");
  const typeLocation = gl.getUniformLocation(program, "uObjectType");
  const scaleLocation = gl.getUniformLocation(program, "uModelScale");
  const ballLocation = gl.getUniformLocation(program, "uBallCenter");
  const colorLocation = gl.getUniformLocation(program, "uColor");
  const textureFlagLocation = gl.getUniformLocation(program, "uHasTexture");
  const samplerLocation = gl.getUniformLocation(program, "uEarthTexture");

  if (
    positionLocation < 0 || uvLocation < 0 || !timeLocation || !aspectLocation ||
    !typeLocation || !scaleLocation || !ballLocation || !colorLocation ||
    !textureFlagLocation || !samplerLocation
  ) {
    gl.deleteProgram(program);
    canvas.classList.add("globe-fallback");
    return () => canvas.classList.remove("globe-fallback");
  }

  type Geometry = {
    vertexBuffer: WebGLBuffer;
    indexBuffer?: WebGLBuffer;
    vertexCount: number;
    indexCount?: number;
  };

  function createSphereGeometry(radius: number, latitudeBands: number, longitudeBands: number): Geometry | null {
    const vertices: number[] = [];
    const indices: number[] = [];

    for (let latitude = 0; latitude <= latitudeBands; latitude += 1) {
      const v = latitude / latitudeBands;
      const theta = v * Math.PI;
      for (let longitude = 0; longitude <= longitudeBands; longitude += 1) {
        const u = longitude / longitudeBands;
        const phi = u * Math.PI * 2;
        vertices.push(
          radius * Math.sin(theta) * Math.cos(phi),
          radius * Math.cos(theta),
          radius * Math.sin(theta) * Math.sin(phi),
          u,
          1 - v,
        );
      }
    }

    for (let latitude = 0; latitude < latitudeBands; latitude += 1) {
      for (let longitude = 0; longitude < longitudeBands; longitude += 1) {
        const first = latitude * (longitudeBands + 1) + longitude;
        const second = first + longitudeBands + 1;
        indices.push(first, second, first + 1, second, second + 1, first + 1);
      }
    }

    const vertexBuffer = gl.createBuffer();
    const indexBuffer = gl.createBuffer();
    if (!vertexBuffer || !indexBuffer) {
      if (vertexBuffer) gl.deleteBuffer(vertexBuffer);
      if (indexBuffer) gl.deleteBuffer(indexBuffer);
      return null;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

    return {
      vertexBuffer,
      indexBuffer,
      vertexCount: vertices.length / 5,
      indexCount: indices.length,
    };
  }

  const globeGeometry = createSphereGeometry(0.79, lowMemoryDevice ? 36 : 48, lowMemoryDevice ? 52 : 72);
  const satelliteGeometry = createSphereGeometry(1, lowMemoryDevice ? 10 : 14, lowMemoryDevice ? 14 : 18);
  const orbitRadius = 1.58;
  const trailBuffer = gl.createBuffer();
  const earthTexture = gl.createTexture();

  if (!globeGeometry || !satelliteGeometry || !trailBuffer || !earthTexture) {
    [globeGeometry, satelliteGeometry].forEach((geometry) => {
      if (geometry) {
        gl.deleteBuffer(geometry.vertexBuffer);
        if (geometry.indexBuffer) gl.deleteBuffer(geometry.indexBuffer);
      }
    });
    if (trailBuffer) gl.deleteBuffer(trailBuffer);
    if (earthTexture) gl.deleteTexture(earthTexture);
    gl.deleteProgram(program);
    canvas.classList.add("globe-fallback");
    return () => canvas.classList.remove("globe-fallback");
  }

  gl.bindTexture(gl.TEXTURE_2D, earthTexture);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    1,
    1,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    new Uint8Array([8, 28, 72, 255]),
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  let hasEarthTexture = false;
  let refreshStaticFrame: (() => void) | undefined;
  const earthImage = new Image();
  earthImage.crossOrigin = "anonymous";
  earthImage.onload = () => {
    try {
      gl.bindTexture(gl.TEXTURE_2D, earthTexture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, earthImage);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.generateMipmap(gl.TEXTURE_2D);
      hasEarthTexture = true;
      if (reducedMotion) refreshStaticFrame?.();
    } catch {
      hasEarthTexture = false;
    }
  };
  earthImage.onerror = () => {
    hasEarthTexture = false;
  };
  // Skip the large texture download on memory-constrained devices; the shader
  // provides a lightweight procedural Earth surface instead.
  if (!lowMemoryDevice) {
    // NASA/GSFC Blue Marble true-colour global imagery, mapped onto the rotating sphere.
    earthImage.src = "/earth-texture.png";
  }

  const setVertexLayout = (buffer: WebGLBuffer) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 20, 0);
    gl.enableVertexAttribArray(uvLocation);
    gl.vertexAttribPointer(uvLocation, 2, gl.FLOAT, false, 20, 12);
  };

  function drawIndexed(
    geometry: Geometry,
    objectType: number,
    color: [number, number, number, number],
    ballCenter: [number, number, number] = [0, 0, 0],
    modelScale = 1,
  ) {
    if (!geometry.indexBuffer || !geometry.indexCount) return;
    setVertexLayout(geometry.vertexBuffer);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, geometry.indexBuffer);
    gl.uniform1f(typeLocation, objectType);
    gl.uniform1f(scaleLocation, modelScale);
    gl.uniform3f(ballLocation, ballCenter[0], ballCenter[1], ballCenter[2]);
    gl.uniform4f(colorLocation, color[0], color[1], color[2], color[3]);
    gl.drawElements(gl.TRIANGLES, geometry.indexCount, gl.UNSIGNED_SHORT, 0);
  }

  const ringRadius = () => orbitRadius;
  const inclination = 0.96;
  const orbitPoint = (angle: number): [number, number, number] => {
    const radius = ringRadius();
    const sine = Math.sin(angle);
    return [
      radius * Math.cos(angle),
      -radius * sine * Math.cos(inclination),
      radius * sine * Math.sin(inclination),
    ];
  };

  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  gl.disable(gl.CULL_FACE);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, earthTexture);
  gl.uniform1i(samplerLocation, 0);

  let animationFrame = 0;
  let lastWidth = 0;
  let lastHeight = 0;
  let previousTimestamp = 0;
  let lastRenderTimestamp = 0;
  let isVisible = true;
  let isPageVisible = !document.hidden;
  let isDisposed = false;
  let globeRotationTime = 0;
  let rotationDirection = 1;
  let targetRotationDirection = 1;
  let pointerX = -2;
  let pointerY = -2;
  let satelliteDodgeOffset = 0;
  let targetDodgeOffset = 0;
  let currentBaseOrbitAngle = 0;
  let satelliteDodgeArmed = true;
  const interactionSurface = canvas.parentElement;

  const updatePointer = (event: PointerEvent) => {
    if (!interactionSurface) return;
    const rect = canvas.getBoundingClientRect();
    pointerX = (event.clientX - rect.left) / Math.max(1, rect.width);
    pointerY = (event.clientY - rect.top) / Math.max(1, rect.height);
    const dx = pointerX - 0.5;
    const dy = pointerY - 0.5;
    const globeRadius = Math.min(rect.width, rect.height) * 0.34;
    const px = dx * rect.width;
    const py = dy * rect.height;
    const overGlobe = Math.hypot(px, py) < globeRadius;
    targetRotationDirection = overGlobe ? -1 : 1;

    // Each close pass advances the satellite phase; the offset never decreases.
    const currentOrbitAngle = currentBaseOrbitAngle + satelliteDodgeOffset;
    const ballCenter = orbitPoint(currentOrbitAngle);
    const projectedBallX = 0.5 + (ballCenter[0] * 0.72 * 0.92) / (2 * (rect.width / rect.height));
    const projectedBallY = 0.5 - (ballCenter[1] * 0.72 * 0.92) / 2;
    const nearSatellite = Math.hypot(pointerX - projectedBallX, pointerY - projectedBallY) < 0.14;
    if (nearSatellite && satelliteDodgeArmed) {
      targetDodgeOffset += 0.62;
      satelliteDodgeArmed = false;
    } else if (!nearSatellite) {
      satelliteDodgeArmed = true;
    }
  };
  const clearPointer = () => {
    pointerX = -2;
    pointerY = -2;
    targetRotationDirection = 1;
    satelliteDodgeArmed = true;
  };
  interactionSurface?.addEventListener("pointermove", updatePointer, { passive: true });
  interactionSurface?.addEventListener("pointerleave", clearPointer);

  const render = (timestamp: number) => {
    const deltaSeconds = previousTimestamp ? Math.min((timestamp - previousTimestamp) / 1000, 0.05) : 0;
    previousTimestamp = timestamp;
    rotationDirection += (targetRotationDirection - rotationDirection) * Math.min(1, deltaSeconds * 4.5);
    globeRotationTime += deltaSeconds * rotationDirection;
    satelliteDodgeOffset += (targetDodgeOffset - satelliteDodgeOffset) * Math.min(1, deltaSeconds * 5.5);
    if (lowMemoryDevice && timestamp - lastRenderTimestamp < 32) {
      animationFrame = window.requestAnimationFrame(render);
      return;
    }
    lastRenderTimestamp = timestamp;
    const ratio = Math.min(window.devicePixelRatio || 1, lowMemoryDevice ? 1 : 1.5);
    const width = Math.max(1, Math.round((canvas.clientWidth || 320) * ratio));
    const height = Math.max(1, Math.round((canvas.clientHeight || 320) * ratio));
    if (width !== lastWidth || height !== lastHeight) {
      canvas.width = width;
      canvas.height = height;
      lastWidth = width;
      lastHeight = height;
    }

    gl.viewport(0, 0, width, height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(program);
    gl.uniform1f(timeLocation, reducedMotion ? 0 : globeRotationTime);
    gl.uniform1f(aspectLocation, width / height);
    gl.uniform1f(textureFlagLocation, hasEarthTexture ? 1 : 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, earthTexture);

    // Draw the opaque globe first. Depth testing hides the far-side satellite trail.
    gl.depthMask(true);
    drawIndexed(globeGeometry, 0, [1, 1, 1, 1]);

    const time = reducedMotion ? 0 : timestamp / 1000;
    const baseOrbitAngle = time * 0.34;
    currentBaseOrbitAngle = baseOrbitAngle;
    const orbitAngle = baseOrbitAngle + satelliteDodgeOffset;

    // Only the moving satellite and its flame are drawn; there is no permanent ring.
    // A tapered, camera-facing ribbon creates a visible golden flame trail.
    // Triangle geometry is used instead of GL_LINE_STRIP because line width is
    // limited to one pixel on many browsers and GPUs.
    const trailVertices: number[] = [];
    const trailPoints = 70;
    const ribbonHalfWidth = 0.038;
    for (let index = trailPoints; index >= 0; index -= 1) {
      const progress = 1 - index / trailPoints;
      const point = orbitPoint(orbitAngle - index * 0.018);
      const taper = Math.pow(progress, 1.45);
      const width = ribbonHalfWidth * taper;
      const alpha = progress;
      trailVertices.push(
        point[0], point[1] - width, point[2], alpha, 0,
        point[0], point[1] + width, point[2], alpha, 1,
      );
    }
    gl.depthMask(false);
    gl.bindBuffer(gl.ARRAY_BUFFER, trailBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(trailVertices), gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 20, 0);
    gl.enableVertexAttribArray(uvLocation);
    gl.vertexAttribPointer(uvLocation, 2, gl.FLOAT, false, 20, 12);
    gl.uniform1f(typeLocation, 3);
    gl.uniform4f(colorLocation, 0.82, 0.66, 0.45, 0.58);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, (trailPoints + 1) * 2);

    // A shorter, brighter inner streak gives the satellite a warm flame core.
    const innerTrail: number[] = [];
    for (let index = 30; index >= 0; index -= 1) {
      const progress = 1 - index / 30;
      const point = orbitPoint(orbitAngle - index * 0.018);
      const width = 0.012 * Math.pow(progress, 1.2);
      innerTrail.push(
        point[0], point[1] - width, point[2], progress, 0,
        point[0], point[1] + width, point[2], progress, 1,
      );
    }
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(innerTrail), gl.DYNAMIC_DRAW);
    gl.uniform4f(colorLocation, 0.96, 0.83, 0.63, 0.68);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, innerTrail.length / 5);

    gl.depthMask(true);
    const ballCenter = orbitPoint(orbitAngle);
    // Bright golden satellite at the head of the tapered flame.
    drawIndexed(satelliteGeometry, 2, [0.9, 0.79, 0.62, 1], ballCenter, 0.06);

    if (!motionLimited && isVisible && isPageVisible && !isDisposed) {
      animationFrame = window.requestAnimationFrame(render);
    }
  };

  const startAnimation = () => {
    if (isDisposed || motionLimited || !isVisible || !isPageVisible || animationFrame) return;
    previousTimestamp = 0;
    animationFrame = window.requestAnimationFrame(render);
  };
  const stopAnimation = () => {
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  };
  const onContextLost = (event: Event) => {
    event.preventDefault();
    stopAnimation();
    canvas.classList.add("globe-fallback");
  };
  canvas.addEventListener("webglcontextlost", onContextLost, false);
  const visibilityObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) startAnimation();
        else stopAnimation();
      }, { threshold: 0.01 })
    : undefined;
  visibilityObserver?.observe(canvas);
  const onPageVisibilityChange = () => {
    isPageVisible = !document.hidden;
    if (isPageVisible) startAnimation();
    else stopAnimation();
  };
  document.addEventListener("visibilitychange", onPageVisibilityChange);

  refreshStaticFrame = () => render(0);
  render(0);
  if (!motionLimited) startAnimation();

  return () => {
    isDisposed = true;
    stopAnimation();
    visibilityObserver?.disconnect();
    document.removeEventListener("visibilitychange", onPageVisibilityChange);
    canvas.removeEventListener("webglcontextlost", onContextLost);
    interactionSurface?.removeEventListener("pointermove", updatePointer);
    interactionSurface?.removeEventListener("pointerleave", clearPointer);
    earthImage.onload = null;
    earthImage.onerror = null;
    earthImage.src = "";
    gl.deleteBuffer(globeGeometry.vertexBuffer);
    if (globeGeometry.indexBuffer) gl.deleteBuffer(globeGeometry.indexBuffer);
    gl.deleteBuffer(satelliteGeometry.vertexBuffer);
    if (satelliteGeometry.indexBuffer) gl.deleteBuffer(satelliteGeometry.indexBuffer);
    gl.deleteBuffer(trailBuffer);
    gl.deleteTexture(earthTexture);
    gl.deleteProgram(program);
    canvas.classList.remove("globe-fallback");
  };
}
