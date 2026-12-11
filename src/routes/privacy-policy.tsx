import { createFileRoute } from "@tanstack/react-router";
import { SitePage, pageMeta } from "./-site-page";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageMeta(
      "Privacy Policy",
      "Learn how Digitalivez handles sign-up details, session cookies, local toolkit progress, and website analytics.",
      "/privacy-policy",
    ),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <SitePage title="Privacy Policy" eyebrow="Last updated December 10, 2026">
      <p>
        Digitalivez ("we", "us", or "our") respects your privacy. This policy describes how
        information may be collected and used when you visit digitalivez.com or create access to
        the free Income Automation System.
      </p>

      <h2 className="pt-4 font-serif text-2xl text-white">Information you provide</h2>
      <p>
        When you create free access, we collect the name and email address you submit. These details
        are sent securely to Brevo, our contact-management service provider, so we can create and
        maintain your access record. The sign-up form does not subscribe you to promotional emails.
        You may also contact us by email and provide information needed to respond to your inquiry.
      </p>

      <h2 className="pt-4 font-serif text-2xl text-white">How toolkit progress is stored</h2>
      <p>
        Your prompt responses, personalised fields, notes, and completion progress are stored in
        your browser using local storage. The interactive toolkit does not send this information
        to Digitalivez. It remains on the browser and device where you use the system. Use the
        toolkit's backup feature before clearing browser data or moving to another device.
      </p>

      <h2 className="pt-4 font-serif text-2xl text-white">Access cookies and security</h2>
      <p>
        After successful registration, we set an essential, signed access cookie named
        digitalivez_access. It is HTTP-only, uses the Secure attribute on HTTPS connections, and
        expires after 30 days. The cookie allows the website to recognise your active toolkit
        session. You can end the session with the Sign out control in the toolkit.
      </p>

      <h2 className="pt-4 font-serif text-2xl text-white">Cookies and analytics</h2>
      <p>
        Our site uses a cookie to remember your analytics choice. Google Analytics and Meta Pixel
        are only loaded if you select "Allow cookies and analytics" in the consent banner. Meta may
        receive browser, device, and page-view information to measure site visits and advertising;
        its processing is governed by its own privacy terms. You can reject optional analytics or
        change your choice at any time using the button below. Analytics choices are separate from
        the essential access cookie described above.
      </p>
      <button
        type="button"
        data-cookie-settings
        className="rounded-md border border-[#d7b76b]/50 px-4 py-2 text-sm text-[#e8ce91] transition-colors hover:border-[#e8ce91] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d7b76b]"
      >
        Cookie settings
      </button>

      <h2 className="pt-4 font-serif text-2xl text-white">Retention, security, and your choices</h2>
      <p>
        We retain sign-up contact information for as long as reasonably needed to operate access
        to the free system or respond to your requests. You may request access, correction, or
        deletion of your contact information by emailing{" "}
        <a
          className="text-[#e8ce91] underline transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d7b76b]"
          href="mailto:contact@digitalivez.com"
        >
          contact@digitalivez.com
        </a>
        . We apply reasonable safeguards, but no method of transmission or storage is guaranteed
        to be completely secure. Our website and service providers may also process technical data
        such as browser, device, and usage information.
      </p>

      <h2 className="pt-4 font-serif text-2xl text-white">Third parties, children, and updates</h2>
      <p>
        Brevo processes sign-up contact information on our behalf under its own service terms and
        privacy policy. Analytics providers process information according to their own terms. Our
        services are not directed to children under 13. We may update this policy by posting a
        revised version on this page.
      </p>
    </SitePage>
  );
}
