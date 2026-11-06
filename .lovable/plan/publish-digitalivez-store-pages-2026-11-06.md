# Publish Digitalivez Store Pages

## Goal
Add the requested public pages to the existing Gumroad storefront without replacing or changing the Income Automation Systems offer or checkout.

## What will change
- Update the existing home page navigation to Home, Blog, Resources, Products, About, and Contact.
- Create a blog index with three brand-only educational articles; a Resources page with useful free worksheets and links to the existing product; and Products, About, Contact, FAQ, and requested policy pages.
- Add matching footer links and copyright information to public pages.
- Use page-specific titles, descriptions, canonical URLs, social metadata, accessible headings and image text, and appropriate structured data where supported.
- Preview pages, then publish them to Gumroad and verify public URLs and links.

## Constraints
- Preserve the existing product, its price, and its purchase destinations.
- Do not invent testimonials, revenue claims, personal identity, or legal facts; keep policy language general and clearly informational.
- Gumroad currently sends `X-Robots-Tag: noindex` for this storefront and controls its `robots.txt`; `/sitemap.xml` currently returns 404. Gumroad page HTML cannot override these host-level settings or serve a guaranteed raw XML sitemap. Do not claim those indexing requirements are met; report the platform limitation and the account-compliance steps separately.
- Publishing requires Gumroad CLI authorization. If authorization is unavailable, leave the pages prepared and identify the exact action needed to publish.

## Technical details
- Keep `landing.html` canonical and mirror it to `public/landing.html` for preview.
- Store each standalone Gumroad page as self-contained HTML, with shared visual language and direct, working page URLs.
- Use Gumroad's supported `pages` CLI workflow rather than changing the custom domain or moving the storefront to another host.
