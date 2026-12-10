import { createFileRoute } from "@tanstack/react-router";
import { SitePage, pageMeta } from "./-site-page";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageMeta(
      "Contact Us",
      "Contact Digitalivez for help with the free Income Automation System, account access, or general questions.",
      "/contact",
    ),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SitePage title="We’re here to help." eyebrow="Contact Digitalivez">
      <p>
        Have a question about the free Income Automation System, creating access, or using the
        interactive prompts? Send us a note and include the details that will help us understand
        what you need.
      </p>
      <p>
        <a
          className="inline-flex rounded-full border border-[#d7b76b]/50 px-6 py-3 font-medium text-[#e8ce91] transition hover:bg-[#d7b76b]/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d7b76b]"
          href="mailto:contact@digitalivez.com"
        >
          Email contact@digitalivez.com
        </a>
      </p>
      <p className="text-sm">
        For an access-related request, include the email address you used to register. Do not send
        passwords or private account credentials by email.
      </p>
    </SitePage>
  );
}
