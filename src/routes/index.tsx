import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import homepageSource from "../../landing.html?raw";

const homepageTitle = "Income Automation Systems | Interactive AI Prompt Toolkit";
const homepageDescription =
  "Interactive prompt toolkit with 70 AI prompts total: 62 across six core modules and an eight-prompt bonus collection, plus a seven-day action plan and prompts for outreach, roadmap and launch planning.";
const homepageKeywords =
  "income automation system, skill to offer, client pipeline, freelancer tools, service offer pricing, online business workflows";
const checkoutUrl =
  "https://incomeaiofficial.gumroad.com/l/blueprint?wanted=true&utm_source=digitalivez&utm_medium=website&utm_campaign=income_automation_systems&utm_content=main_homepage";
const homepageStyles = Array.from(
  homepageSource.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi),
  (match) => match[1] ?? "",
).join("\n");
const homepageBody = homepageSource.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? "";
const homepageMarkup = homepageBody
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(
    /https:\/\/incomeaiofficial\.gumroad\.com\/l\/blueprint(?:\?[^\s"']*)?/g,
    checkoutUrl,
  );

const fullscreenStyles = `
.standalone-home main > section {
  min-height: 100vh;
  min-height: 100svh;
}
.standalone-home main > section:not(.hero):not(.final) {
  display: flex;
  align-items: center;
}
.standalone-home main > section.final {
  display: flex;
  align-items: center;
}
.standalone-home .brand-authority {
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  align-items: center;
  justify-content: center;
}
@media (prefers-reduced-motion: reduce) {
  .standalone-home .reveal {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
}
`;
const fullHomepageStyles = `${homepageStyles}\n${fullscreenStyles}`;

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
      { name: "twitter:card", content: "summary" },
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

    const listeners = new AbortController();
    const { signal } = listeners;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
        { threshold: 0.12 },
      );
      revealItems.forEach((item) => revealObserver?.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("in"));
    }

    const topButton = page.querySelector<HTMLButtonElement>("#topButton");
    const mobileShare = page.querySelector<HTMLElement>("#mobileShare");
    const footer = page.querySelector<HTMLElement>(".site-footer");
    const onScroll = () => {
      const footerVisible = footer !== null && footer.getBoundingClientRect().top < window.innerHeight;
      topButton?.classList.toggle("show", window.scrollY > 560 && !footerVisible);
      mobileShare?.classList.toggle("footer-visible", footerVisible);
    };

    window.addEventListener("scroll", onScroll, { passive: true, signal });
    onScroll();
    topButton?.addEventListener(
      "click",
      () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }),
      { signal },
    );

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

    const visual = page.querySelector<HTMLElement>("#systemVisual");
    if (visual && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
      visual.addEventListener(
        "mousemove",
        (event) => {
          const bounds = visual.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;
          visual.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg)`;
        },
        { signal },
      );
      visual.addEventListener("mouseleave", () => (visual.style.transform = ""), { signal });
    }

    const shareUrl = encodeURIComponent(window.location.href.split("#")[0] ?? window.location.href);
    const shareTitle = encodeURIComponent("Income Automation Systems");
    const shareUrls: Record<string, string> = {
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
      whatsapp: `https://wa.me/?text=${shareTitle}%20${shareUrl}`,
      email: `mailto:?subject=${shareTitle}&body=${shareUrl}`,
    };
    page.querySelectorAll<HTMLAnchorElement>(".share-target").forEach((link) => {
      const network = link.dataset.share;
      if (network && shareUrls[network]) link.href = shareUrls[network];
    });

    const shareToggle = page.querySelector<HTMLButtonElement>("#shareToggle");
    shareToggle?.addEventListener(
      "click",
      () => {
        const open = mobileShare?.classList.toggle("open") ?? false;
        shareToggle.setAttribute("aria-expanded", String(open));
      },
      { signal },
    );

    const toast = page.querySelector<HTMLElement>("#toast");
    let toastTimer: number | undefined;
    const showToast = () => {
      if (!toast) return;
      toast.classList.add("show");
      if (toastTimer !== undefined) window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => toast.classList.remove("show"), 1600);
    };
    page.querySelectorAll<HTMLButtonElement>(".copy-link").forEach((button) => {
      button.addEventListener(
        "click",
        () => {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(window.location.href).then(showToast).catch(showToast);
          } else {
            showToast();
          }
        },
        { signal },
      );
    });

    const modal = page.querySelector<HTMLDivElement>("#sampleModal");
    const openModalButton = page.querySelector<HTMLButtonElement>("#openSample");
    const closeModalButton = page.querySelector<HTMLButtonElement>("#closeSample");
    let lastFocusedElement: HTMLElement | null = null;
    const showModal = () => {
      if (!modal) return;
      lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      modal.hidden = false;
      modal.style.display = "flex";
      document.body.classList.add("modal-open");
      closeModalButton?.focus();
    };
    const hideModal = () => {
      if (!modal) return;
      modal.hidden = true;
      modal.style.display = "none";
      document.body.classList.remove("modal-open");
      lastFocusedElement?.focus();
    };

    openModalButton?.addEventListener("click", showModal, { signal });
    closeModalButton?.addEventListener("click", hideModal, { signal });
    modal?.addEventListener("click", (event) => {
      if (event.target === modal) hideModal();
    }, { signal });
    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Escape") {
          if (modal && !modal.hidden) hideModal();
          if (navToggle?.getAttribute("aria-expanded") === "true") {
            closeNav();
            navToggle.focus();
          }
        }
      },
      { signal },
    );

    return () => {
      listeners.abort();
      revealObserver?.disconnect();
      if (toastTimer !== undefined) window.clearTimeout(toastTimer);
      page.classList.remove("js");
      document.body.classList.remove("modal-open");
    };
  }, []);

  return (
    <div ref={pageRef} className="standalone-home">
      <style>{fullHomepageStyles}</style>
      <div dangerouslySetInnerHTML={{ __html: homepageMarkup }} />
    </div>
  );
}
