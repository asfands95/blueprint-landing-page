import { createFileRoute } from "@tanstack/react-router";
import { SitePage, pageMeta } from "./-site-page";

export const Route = createFileRoute("/disclaimer")({
  head: () =>
    pageMeta(
      "Disclaimer",
      "Important information about educational content, results, and third-party links on Digitalivez.",
      "/disclaimer",
    ),
  component: DisclaimerPage,
});

function DisclaimerPage() {
  return (
    <SitePage title="Disclaimer" eyebrow="Important information">
      <p>
        Content and products on this website are provided for educational and informational purposes
        only. They are not financial, legal, tax, or professional advice. Consider consulting a
        qualified professional for advice specific to your circumstances.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">No guarantee of results</h2>
      <p>
        Income Automation Systems provides frameworks, examples, and workflows—not a promise of
        income or business outcomes. Your results depend on many factors, including your experience,
        effort, market conditions, and decisions. Past or illustrative results do not guarantee
        future performance.
      </p>
      <h2 className="pt-4 font-serif text-2xl text-white">Third-party services</h2>
      <p>
        References or links to third-party sites are provided for convenience. Digitalivez does not
        control or endorse all third-party content and is not responsible for its availability,
        accuracy, or policies.
      </p>
      <p>
        By using this website or its materials, you are responsible for your own decisions and use
        of the information provided.
      </p>
    </SitePage>
  );
}
