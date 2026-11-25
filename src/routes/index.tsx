import { createFileRoute } from "@tanstack/react-router";

const homepageTitle = "Income Automation Systems | From Skill to Offer and Client Pipeline";
const homepageDescription =
  "A guided browser app for freelancers, creators, and service providers to turn a skill into a priced offer and a client pipeline.";
const homepageKeywords =
  "income automation app, skill to offer, client pipeline, freelancer tools, service offer pricing, online business workflows";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: homepageTitle },
      { name: "description", content: homepageDescription },
      { name: "keywords", content: homepageKeywords },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: homepageTitle },
      { property: "og:description", content: homepageDescription },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Digitalivez" },
      { property: "og:url", content: "https://digitalivez.com/" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: homepageTitle },
      { name: "twitter:description", content: homepageDescription },
    ],
    links: [{ rel: "canonical", href: "https://digitalivez.com/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/landing.html"
      title="Income Automation Systems homepage"
      className="block h-screen w-full border-0 bg-background"
    />
  );
}
