import { createFileRoute } from "@tanstack/react-router";
import { SitePage, pageMeta } from "./-site-page";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () =>
    pageMeta(
      "Terms & Conditions",
      "Read the terms governing use of the Digitalivez website and products.",
      "/terms-and-conditions",
    ),
  component: TermsPage,
});

function TermsPage() {
  return (
    <SitePage title="Terms & Conditions" eyebrow="Last updated November 11, 2026">
      <p>
        These terms govern your access to digitalivez.com and products offered by Digitalivez (“we,”
        “us,” or “our”). By using the website or purchasing a product, you agree to these terms. If
        you do not agree, please do not use the site or services.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">Products and use</h2>
      <p>
        Product descriptions and prices are presented at checkout and may change. After purchase,
        you receive a personal, non-exclusive, non-transferable license to use the materials for
        your own lawful purposes. You may not resell, redistribute, publish, or commercially exploit
        the materials without written permission.
      </p>
      <h2 id="refunds" className="pt-4 font-serif text-2xl text-white">
        Payments and refunds
      </h2>
      <p>
        Payments are processed by the checkout provider shown at purchase. Refund eligibility is
        subject to the refund terms presented at checkout; the Income Automation Systems offer
        describes a 30-day refund guarantee. Contact contact@digitalivez.com for assistance.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">
        Acceptable use and intellectual property
      </h2>
      <p>
        You agree not to misuse the website, interfere with its operation, or violate applicable
        law. Website content and product materials are owned by Digitalivez or its licensors and are
        protected by applicable intellectual-property laws.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">Disclaimers and limitation</h2>
      <p>
        The website and materials are provided “as is” to the extent permitted by law. We make no
        guarantee of specific business or income outcomes. To the extent permitted by law,
        Digitalivez will not be liable for indirect or consequential losses arising from your use of
        the website or materials.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">Updates and contact</h2>
      <p>
        We may update these terms by posting a revised version here. Continued use after an update
        constitutes acceptance of the revised terms. Questions can be sent to{" "}
        <a
          className="text-[#e8ce91] underline transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d7b76b]"
          href="mailto:contact@digitalivez.com"
        >
          contact@digitalivez.com
        </a>
        .
      </p>
    </SitePage>
  );
}
