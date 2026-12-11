import { createFileRoute } from "@tanstack/react-router";
import { SitePage, pageMeta } from "./-site-page";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => pageMeta("Terms & Conditions", "Read the terms governing access to and use of the free Digitalivez Income Automation System.", "/terms-and-conditions"),
  component: TermsPage,
});

function TermsPage() {
  return (
    <SitePage title="Terms & Conditions" eyebrow="Last updated December 10, 2026">
      <p>
        These terms govern your access to digitalivez.com and the free Income Automation System
        provided by Digitalivez ("we", "us", or "our"). By using the website or creating access, you
        agree to these terms. If you do not agree, do not use the website or system.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">Free access and permitted use</h2>
      <p>
        The Income Automation System is currently provided free of charge. Registration is used to
        create an access record and maintain a browser session; no checkout or payment is required.
        Access is personal, non-exclusive, and non-transferable. You may use the prompts and
        resources for your own lawful learning and work. You may not resell, sublicense, republish,
        bulk-distribute, or commercially redistribute the system or its underlying materials
        without written permission from Digitalivez.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">Acceptable use</h2>
      <p>
        You agree not to misuse the website, attempt to bypass access controls, interfere with its
        operation or security, use automated methods to harvest or disrupt the service, or violate
        applicable law. We may suspend access where we reasonably believe these terms or the
        security of the service have been breached.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">Intellectual property</h2>
      <p>
        Website design, written materials, prompt collections, and other system content are owned
        by Digitalivez or its licensors and are protected by applicable intellectual-property laws.
        These terms do not transfer ownership to you. Your own notes and personalised prompt fields
        remain stored locally in your browser as described in the Privacy Policy.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">No guarantee of results</h2>
      <p>
        The system provides educational prompts, examples, and planning frameworks. It does not
        guarantee clients, sales, employment, income, or any particular business outcome. Your
        results depend on factors including your skills, effort, market conditions, and decisions.
        AI-generated information may be inaccurate or incomplete; verify important facts and seek
        qualified advice where appropriate.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">Availability and changes</h2>
      <p>
        We may update, change, suspend, or discontinue parts of the website or system to maintain
        or improve the service. To the extent permitted by law, the website and system are provided
        "as is", without warranties, and Digitalivez will not be liable for indirect or
        consequential losses arising from their use.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">Updates and contact</h2>
      <p>
        We may update these terms by posting a revised version here. Questions can be sent to
        contact@digitalivez.com.
      </p>
    </SitePage>
  );
}
