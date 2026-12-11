import { createFileRoute } from "@tanstack/react-router";
import toolkitHtml from "../assets/income-automation-toolkit.html?raw";
import { SiteFooter, SiteHeader } from "./-site-page";

export const Route = createFileRoute("/toolkit")({
  head: () => ({
    meta: [
      { title: "Your Income Automation System | Digitalivez" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ToolkitPage,
});

function ToolkitPage() {
  return (
    <div className="digitalivez-app-shell">
    <SiteHeader />
    <main className="site-toolkit-main min-h-screen w-full overflow-hidden bg-[#0b1118]">
      <iframe
        title="Digitalivez Income Automation System"
        srcDoc={toolkitHtml}
        className="block h-[100svh] min-h-[620px] w-full border-0"
        allow="clipboard-read; clipboard-write"
      />
    </main>
    <SiteFooter />
    </div>
  );
}
