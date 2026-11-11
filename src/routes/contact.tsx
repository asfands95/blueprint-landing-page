import { createFileRoute } from "@tanstack/react-router";
import { SitePage, pageMeta } from "./-site-page";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageMeta(
      "Contact Us",
      "Contact Digitalivez with questions about Income Automation Systems.",
      "/contact",
    ),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SitePage title="We’re here to help." eyebrow="Contact us">
      <p>
        Have a question about Income Automation Systems, your purchase, or how to get started? Send
        our team a note and include any relevant details so we can point you in the right direction.
      </p>
      <p>
        <a
          className="inline-flex rounded-full border border-[#d7b76b]/50 px-6 py-3 font-medium text-[#e8ce91] transition hover:bg-[#d7b76b]/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d7b76b]"
          href="mailto:m.asfandsheraz@gmail.com"
        >
          Email m.asfandsheraz@gmail.com
        </a>
      </p>
      <p className="text-sm">
        For purchase-related questions, include the email address used at checkout.
      </p>
    </SitePage>
  );
}
