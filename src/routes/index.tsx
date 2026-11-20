import { createFileRoute } from "@tanstack/react-router";

const homepageTitle = "Income Automation by Digitalivez Systems | Build Repeatable Income";
const homepageDescription =
  "Build a repeatable online income system with practical workflows for creating offers, finding clients, delivering value, and automating business tasks.";
const homepageKeywords =
  "income automation system, repeatable online income, online business systems, client acquisition, lead generation, offer creation, workflow automation, business automation";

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
      title="Income Automation by Digitalivez Systems landing page"
      className="block h-screen w-full border-0 bg-background"
    />
  );
}
