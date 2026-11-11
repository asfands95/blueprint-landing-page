import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const pages = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Contact Us", "/contact"],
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
  return (
    <div className="min-h-screen bg-[#11110f] text-[#f5f2e9]">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-6 py-5">
          <Link
            to="/"
            className="font-semibold tracking-wide"
            aria-label="Income Automation Systems home"
          >
            Income Automation <span className="text-[#d7b76b]">Systems</span>
          </Link>
          <nav
            aria-label="Primary navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/70"
          >
            {pages.slice(0, 3).map(([label, href]) => (
              <Link
                key={href}
                to={href}
                activeOptions={{ exact: true }}
                activeProps={{ "aria-current": "page" }}
                className={menuLinkClassName}
              >
                {label}
              </Link>
            ))}
            <a
              href="https://blog.digitalivez.com"
              target="_blank"
              rel="noopener noreferrer"
              className={menuLinkClassName}
            >
              Blog<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </nav>
        </div>
      </header>
      <main className="mx-auto min-h-[65vh] max-w-4xl px-6 py-20 sm:py-28">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#d7b76b]">
          {eyebrow}
        </p>
        <h1 className="font-serif text-4xl leading-tight sm:text-6xl">{title}</h1>
        <div className="mt-10 max-w-3xl space-y-6 text-base leading-8 text-white/70">
          {children}
        </div>
      </main>
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-8 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Income Automation Systems · Digitalivez</span>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {pages.map(([label, href]) => (
              <Link
                key={href}
                to={href}
                activeOptions={{ exact: true }}
                activeProps={{ "aria-current": "page" }}
                className={menuLinkClassName}
              >
                {label}
              </Link>
            ))}
            <a
              href="https://blog.digitalivez.com"
              target="_blank"
              rel="noopener noreferrer"
              className={menuLinkClassName}
            >
              Blog<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export const pageMeta = (title: string, description: string, path: string) => ({
  meta: [
    { title: `${title} | Income Automation Systems` },
    { name: "description", content: description },
    { property: "og:url", content: `https://digitalivez.com${path}` },
  ],
  links: [{ rel: "canonical", href: `https://digitalivez.com${path}` }],
});
