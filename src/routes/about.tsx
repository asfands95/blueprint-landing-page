import { createFileRoute } from "@tanstack/react-router";
import { SitePage, pageMeta } from "./-site-page";

export const Route = createFileRoute("/about")({
  head: () =>
    pageMeta(
      "About Us",
      "Learn about Digitalivez and our practical approach to building sustainable income systems.",
      "/about",
    ),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SitePage title="Build income with intention." eyebrow="About Digitalivez">
      <p>
        Digitalivez helps ambitious people turn their skills and experience into practical,
        repeatable income systems. We believe progress comes from clear offers, useful work, and
        consistent processes—not shortcuts or overnight promises.
      </p>
      <p>
        Income Automation Systems brings those ideas together in a hands-on operating blueprint:
        find a valuable skill, package an outcome, build a client pipeline, and create systems that
        make delivery more repeatable.
      </p>
      <p>Our goal is simple: make the next useful step easier to see, take, and improve.</p>
    </SitePage>
  );
}
