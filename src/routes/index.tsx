import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Income Automation Systems | Build Income, Not Another Job" },
      {
        name: "description",
        content:
          "A browser-based web application that helps you set up your income automation system step by step, with repeatable workflows for offers, client acquisition, delivery, and task automation.",
      },
      { property: "og:title", content: "Income Automation Systems" },
      {
        property: "og:description",
        content:
          "Explore step-by-step income automation setup in a browser-based web application, with workflows for offers, client pipelines, and repeatable delivery.",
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
