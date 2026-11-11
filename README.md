# Blueprint Landing Page

Build and publish a custom landing page for my Gumroad product https://incomeaiofficial.gumroad.com/l/blueprint.

Design a unique, conversion-focused page tailored to this product — fully responsive, accessible, and supporting light and dark mode. Save it as one self-contained file, landing.html. The page is sanitized and runs sandboxed: inline CSS/JS (animations, scroll effects, modals) and a Tailwind CDN work. For images and media, use only your product's own assets (run gumroad products view uftmo for its cover and thumbnail URLs), inline data: URIs, or CSS — external image/media hosts are blocked, and the page can't fetch external URLs or read the buyer's account.

IMPORTANT: a custom landing page REPLACES the entire product page, including the native price and "I want this!" button. Your HTML must include at least one buy element (see below) or the product becomes unpurchasable. Always end by loading the live page and clicking through to checkout to confirm the buy flow works.

Mark live values and buy buttons with data attributes that Gumroad fills in server-side:

- data-gumroad-field="name|price|description" — interpolated with the product's current values.

- data-gumroad-action="buy" — wired up to launch the Gumroad checkout. Use on any element (<a>, <button>, <div>).

For products with selection state, set the choice directly on the buy element so the checkout opens pre-selected (an invalid value silently falls back to the product defaults — it won't break the page):

- data-gumroad-option="<variant name>" — for products with variants/versions/tiers.

- data-gumroad-quantity="<integer>" — for products with quantity enabled.

- data-gumroad-price="<decimal>" — for pay-what-you-want products (major units, e.g. "9.99"). This sets ONE fixed price and sends the buyer straight to checkout.

- data-gumroad-recurrence="monthly|quarterly|biannually|yearly|every_two_years" — for membership/subscription products.

Example buy buttons:

  <a data-gumroad-action="buy">Buy now</a>

  <a data-gumroad-action="buy" data-gumroad-option="Pro" data-gumroad-recurrence="yearly">Buy Pro – $99/year</a>

  <button data-gumroad-action="buy" data-gumroad-quantity="2">Buy 2 seats</button>

For a pay-what-you-want product where the buyer should name their OWN price on the page, render a price <input> and post the chosen amount to checkout yourself (do NOT put data-gumroad-action="buy" on this button — Gumroad's delegated buy handler would intercept it before your custom price is added). The page is allowed to post a "gumroad:checkout" message to its parent with any of: variant, quantity, price, recurrence. Use variant for a variant/version/tier name. An empty price falls back to Gumroad's own price-entry step, so there is no dead end:

  <input id="gr-price" type="number" min="0" step="0.01" placeholder="9.99" />

  <button id="gr-buy" type="button">I want this</button>

  <script>

    document.getElementById("gr-buy").addEventListener("click", function () {

      var v = (document.getElementById("gr-price").value || "").trim(), params = {};

      if (v !== "") { var n = parseFloat(v); if (!isNaN(n) && n >= 0) params.price = String(n); }

      parent.postMessage({ type: "gumroad:checkout", params: params }, "*");

    });

  </script>

Then preview, publish, and verify it with the Gumroad CLI:

- Run the real server-side sanitizer WITHOUT publishing and read what it changed: gumroad products page preview uftmo ./landing.html --json --no-input --non-interactive — inspect .sanitization_report. If it stripped tags or attributes your page needs (a buy element, an <input>, a <script>), fix the HTML and preview again. Do this until the report is clean so you never publish a broken page.

- Also inspect the top-level .warning from preview/publish. If it says the page has no buy element, add data-gumroad-action="buy" or a gumroad:checkout postMessage before publishing.

- Publish (or update) the page once preview is clean: gumroad products page publish uftmo ./landing.html --json --no-input --non-interactive — .sanitization_report reflects what actually shipped.

- Confirm it's live and find the public URL: gumroad products page url uftmo --json --jq '.product.landing_url' --no-input --non-interactive

- Remove the landing page and restore the default product page: gumroad products page clear uftmo --yes --json --no-input --non-interactive

If the gumroad CLI isn't installed: brew install antiwork/cli/gumroad (or curl -fsSL https://gumroad.com/install-cli.sh | bash), then run gumroad auth login.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/db3adfd8-c8bf-4788-86c7-de27665a36e9).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
