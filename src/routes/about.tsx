import { createFileRoute } from "@tanstack/react-router";
import { SitePage, pageMeta } from "./-site-page";

export const Route = createFileRoute("/about")({
  head: () =>
    pageMeta(
      "About Us",
      "Discover Digitalivez’s mission to make useful knowledge, practical digital resources, and opportunities for growth more accessible.",
      "/about",
    ),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SitePage title="About Digitalivez" eyebrow="Our story">
      <section aria-labelledby="our-story" className="space-y-4">
        <h2 id="our-story" className="font-serif text-2xl leading-tight text-white sm:text-3xl">
          Our Story
        </h2>
        <p>
          Digitalivez is an independent digital platform built around a simple idea: helping people
          make smarter decisions, discover new opportunities, and work towards a better financial
          future.
        </p>
        <p>
          We believe building wealth, creating income, and growing in the digital world should be
          approached with knowledge, the right resources, and a long-term mindset.
        </p>
        <p>
          That&apos;s why Digitalivez brings together practical business and financial insights,
          informative articles, and useful digital tools in one growing ecosystem.
        </p>
        <p>
          Whether you&apos;re exploring ways to earn online, learning about money and business,
          keeping up with important developments, or looking for tools to simplify your work,
          Digitalivez aims to give you something genuinely useful.
        </p>
      </section>

      <section aria-labelledby="what-we-do" className="space-y-6">
        <h2 id="what-we-do" className="font-serif text-2xl leading-tight text-white sm:text-3xl">
          What We Do
        </h2>
        <div className="space-y-8">
          <section aria-labelledby="insights-knowledge" className="space-y-3">
            <h3 id="insights-knowledge" className="text-lg font-semibold text-[#d7b76b]">
              Insights &amp; Knowledge
            </h3>
            <p>
              We publish practical content covering personal finance, wealth building, online
              income, freelancing, digital business, technology, and important developments that
              affect the way we work and live.
            </p>
            <p>
              Our goal is not simply to share information, but to explain what matters, why it
              matters, and what you can learn or do about it.
            </p>
          </section>

          <section aria-labelledby="digital-tools" className="space-y-3">
            <h3 id="digital-tools" className="text-lg font-semibold text-[#d7b76b]">
              Digital Tools
            </h3>
            <p>
              We develop accessible online tools designed to make everyday digital tasks easier.
              From productivity and marketing utilities to creative and business tools, our goal is
              to help individuals, freelancers, creators, and businesses work more efficiently.
            </p>
          </section>

          <section aria-labelledby="income-business-growth" className="space-y-3">
            <h3 id="income-business-growth" className="text-lg font-semibold text-[#d7b76b]">
              Income &amp; Business Growth
            </h3>
            <p>
              We explore opportunities, strategies, and resources that can help people develop
              valuable skills, create income streams, build digital businesses, and think beyond
              short-term earnings.
            </p>
          </section>
        </div>
      </section>

      <section aria-labelledby="our-mission" className="space-y-4">
        <h2 id="our-mission" className="font-serif text-2xl leading-tight text-white sm:text-3xl">
          Our Mission
        </h2>
        <p>
          Our mission is to make useful knowledge, practical digital resources, and opportunities
          for growth more accessible to everyone.
        </p>
        <p>
          We want to help people think independently, make informed decisions, work smarter, and
          take meaningful steps towards their goals.
        </p>
      </section>

      <section aria-labelledby="our-vision" className="space-y-4">
        <h2 id="our-vision" className="font-serif text-2xl leading-tight text-white sm:text-3xl">
          Our Vision
        </h2>
        <p>
          We envision a digital world where knowledge is accessible, useful tools are within reach,
          and more people have the resources and confidence to build something of their own.
        </p>
      </section>

      <section aria-labelledby="our-philosophy" className="space-y-4">
        <h2
          id="our-philosophy"
          className="font-serif text-2xl leading-tight text-white sm:text-3xl"
        >
          Our Philosophy
        </h2>
        <p>
          We believe in learning before earning, building before scaling, and thinking long term.
        </p>
        <p>
          We don&apos;t believe in overnight success promises or shortcuts to wealth. We believe in
          practical knowledge, consistent improvement, valuable skills, and smarter decisions.
        </p>
      </section>

      <blockquote className="rounded-r-lg border-l-2 border-[#d7b76b] bg-white/[0.03] px-6 py-5 text-lg font-semibold leading-relaxed text-[#f5f2e9] sm:text-xl">
        Digitalivez — Build wealth. Create income. Think long term.
      </blockquote>
    </SitePage>
  );
}
