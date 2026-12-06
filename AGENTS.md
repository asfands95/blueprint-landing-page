# Project architecture

- Keep `landing.html` as the canonical self-contained page and mirror it to `public/landing.html`; render its homepage content natively at `/` without an iframe.
- Keep the extracted homepage CSS in one server-rendered style string before the raw page markup, so first paint is styled before browser hydration.