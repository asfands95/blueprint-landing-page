import { createFileRoute } from "@tanstack/react-router";
import { SitePage, pageMeta } from "./-site-page";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageMeta(
      "Privacy Policy",
      "Learn how Digitalivez handles information when you visit our website or purchase our products.",
      "/privacy-policy",
    ),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <SitePage title="Privacy Policy" eyebrow="Last updated November 11, 2026">
      <p>
        Digitalivez (“we,” “us,” or “our”) respects your privacy. This policy describes how
        information may be collected and used when you visit digitalivez.com or interact with our
        products and services.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">Information we collect</h2>
      <p>
        We may receive information you provide when contacting us or purchasing a product, such as
        your name, email address, and transaction details. Our website and service providers may
        also process technical data such as browser, device, and usage information.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">How information is used</h2>
      <p>
        Information may be used to provide purchases, respond to inquiries, maintain and secure the
        website, improve our services, and meet legal obligations. Payments are handled by
        third-party checkout providers; we do not store full payment-card numbers on this website.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">Cookies and third parties</h2>
      <p>
        Our site or service providers may use cookies or similar technologies for essential
        operation, analytics, and checkout. Third-party services process data under their own
        privacy terms. You can manage cookies through your browser settings.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">Retention, security, and your choices</h2>
      <p>
        We retain information for as long as reasonably needed for the purposes above, and apply
        reasonable safeguards. No method of transmission or storage is guaranteed to be completely
        secure. Depending on your location, you may have rights to access, correct, or delete
        personal information. Contact{" "}
        <a
          className="text-[#e8ce91] underline transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d7b76b]"
          href="mailto:m.asfandsheraz@gmail.com"
        >
          m.asfandsheraz@gmail.com
        </a>{" "}
        to make a request.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">Children and policy updates</h2>
      <p>
        Our services are not directed to children under 13. We may update this policy from time to
        time by posting a revised version on this page.
      </p>
    </SitePage>
  );
}
