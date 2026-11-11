import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Income Automation Systems | Build Income, Not Another Job" },
      {
        name: "description",
        content:
          "A practical operating system for packaging what you know, winning clients, and building repeatable income.",
      },
      { property: "og:title", content: "Income Automation Systems" },
      {
        property: "og:description",
        content:
          "Build offers, client pipelines, and repeatable income systems with 70 action-ready workflows.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://digitalivez.com/" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: "https://digitalivez.com/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/landing.html"
      title="Income Automation Systems landing page"
      className="block h-screen w-full border-0 bg-background"
    />
  );
}
