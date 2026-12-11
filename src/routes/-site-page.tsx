import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";

const quickLinks = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Contact Us", "/contact"],
  ["Free Access", "/signup"],
] as const;

const legalLinks = [
  ["Privacy Policy", "/privacy-policy"],
  ["Disclaimer", "/disclaimer"],
  ["Terms & Conditions", "/terms-and-conditions"],
] as const;

const menuLinkClassName = "site-menu-link rounded-md px-2.5 py-1.5 text-white/70";

export function SitePage({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#11110f] text-[#f5f2e9]">
      <header className="border-b border-white/10">
        <div className="site-header-inner">
          <Link
            to="/"
            className="site-brand"
            aria-label="Digitalivez home"
          >
            <span className="site-brand-mark" aria-hidden="true">
              D
            </span>
            <span className="site-brand-copy">
              <span>Digitalivez</span>
              <small>Income Automation System</small>
            </span>
          </Link>
          <button
            type="button"
            className="site-nav-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="site-primary-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
          <nav
            id="site-primary-navigation"
            aria-label="Primary navigation"
            className={`site-primary-nav text-sm text-white/70${menuOpen ? " is-open" : ""}`}
          >
            <Link
              to="/"
              activeOptions={{ exact: true }}
              activeProps={{ "aria-current": "page" }}
              className={menuLinkClassName}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              activeOptions={{ exact: true }}
              activeProps={{ "aria-current": "page" }}
              className={menuLinkClassName}
              onClick={() => setMenuOpen(false)}
            >
              About Us
            </Link>
            <a
              href="https://blog.digitalivez.com"
              target="_blank"
              rel="noopener noreferrer"
              className={menuLinkClassName}
              onClick={() => setMenuOpen(false)}
            >
              Blog<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href="https://tools.digitalivez.com"
              target="_blank"
              rel="noopener noreferrer"
              className={menuLinkClassName}
              onClick={() => setMenuOpen(false)}
            >
              Tools<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link
              to="/contact"
              activeOptions={{ exact: true }}
              activeProps={{ "aria-current": "page" }}
              className={menuLinkClassName}
              onClick={() => setMenuOpen(false)}
            >
              Contact Us
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto min-h-[65vh] w-full max-w-4xl flex-1 px-6 py-20 sm:py-28">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#d7b76b]">
          {eyebrow}
        </p>
        <h1 className="font-serif text-4xl leading-tight sm:text-6xl">{title}</h1>
        <div className="mt-10 max-w-3xl space-y-6 text-base leading-8 text-white/70">
          {children}
        </div>
      </main>
      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="site-footer-grid">
            <section className="site-footer-brand" aria-label="Digitalivez contact">
              <img
                className="site-footer-logo"
                src="/images/digitalivez-logo.png"
                alt="Digitalivez, smart wealth and digital income"
              />
              <div className="site-footer-contact">
                <p>Connect with us:</p>
                <a className="site-footer-email" href="mailto:contact@digitalivez.com">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="1" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                  <span>contact@digitalivez.com</span>
                </a>
              </div>
            </section>
            <section className="site-footer-column" aria-labelledby="route-footer-quick-links">
              <h2 className="site-footer-heading" id="route-footer-quick-links">
                Quick Links
                <span className="site-footer-chevron" aria-hidden="true" />
              </h2>
              <nav aria-label="Quick links">
                <ul className="site-footer-list">
                  {quickLinks.map(([label, href]) => (
                    <li key={`${label}-${href}`}>
                      <Link
                        to={href}
                        activeOptions={{ exact: true }}
                        activeProps={{ "aria-current": "page" }}
                        className="site-footer-link"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <a
                      className="site-footer-link"
                      href="https://blog.digitalivez.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Blog
                    </a>
                  </li>
                  <li>
                    <a
                      className="site-footer-link"
                      href="https://tools.digitalivez.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Tools<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                </ul>
              </nav>
            </section>
            <section className="site-footer-column" aria-labelledby="route-footer-legal-links">
              <h2 className="site-footer-heading" id="route-footer-legal-links">
                Legal &amp; Policies
                <span className="site-footer-chevron" aria-hidden="true" />
              </h2>
              <nav aria-label="Legal and policy links">
                <ul className="site-footer-list">
                  {legalLinks.map(([label, href]) => (
                    <li key={href}>
                      <Link
                        to={href}
                        activeOptions={{ exact: true }}
                        activeProps={{ "aria-current": "page" }}
                        className="site-footer-link"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </section>
            <section className="site-footer-column" aria-labelledby="route-footer-social-links">
              <h2 className="site-footer-heading" id="route-footer-social-links">
                Follow Digitalivez
                <span className="site-footer-chevron" aria-hidden="true" />
              </h2>
              <nav aria-label="Digitalivez social profiles">
                <ul className="site-footer-list site-footer-social-list">
                  <li>
                    <a
                      className="site-footer-link site-footer-social"
                      href="https://www.facebook.com/digitalivez"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="site-footer-social-mark" aria-hidden="true">
                        f
                      </span>
                      <span>Digitalivez on Facebook</span>
                    </a>
                  </li>
                  <li>
                    <a
                      className="site-footer-link site-footer-social"
                      href="https://www.threads.net/@digitalivez"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="site-footer-social-mark" aria-hidden="true">
                        @
                      </span>
                      <span>Digitalivez on Threads</span>
                    </a>
                  </li>
                  <li>
                    <a
                      className="site-footer-link site-footer-social"
                      href="https://x.com/digitalivez"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="site-footer-social-mark" aria-hidden="true">
                        X
                      </span>
                      <span>Digitalivez on X</span>
                    </a>
                  </li>
                  <li>
                    <a
                      className="site-footer-link site-footer-social"
                      href="https://www.youtube.com/@Digitalivez"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="site-footer-social-mark" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7-11-7Z" />
                        </svg>
                      </span>
                      <span>Digitalivez on YouTube</span>
                    </a>
                  </li>
                  <li>
                    <a
                      className="site-footer-link site-footer-social"
                      href="https://www.pinterest.com/digitalivez/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="site-footer-social-mark" aria-hidden="true">P</span>
                      <span>Digitalivez on Pinterest</span>
                    </a>
                  </li>
                </ul>
              </nav>
            </section>
          </div>
          <div className="site-footer-bottom">© 2026 Digitalivez. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}

export const pageMeta = (title: string, description: string, path: string) => {
  const pageTitle = `${title} | Digitalivez`;

  return {
    meta: [
      { title: pageTitle },
      { name: "description", content: description },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Digitalivez" },
      { property: "og:url", content: `https://digitalivez.com${path}` },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: pageTitle },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: `https://digitalivez.com${path}` }],
  };
};
