import { Link, createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "./-site-page";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Free Access | Digitalivez" },
      {
        name: "description",
        content: "Open the free Digitalivez Income Automation System. No registration or payment required.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: SignupPage,
});

function SignupPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#080d17] text-[#f8f7f3]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_0%,rgba(57,97,171,0.23),transparent_76%)]" />
      <SiteHeader />
      <main className="relative z-10 flex w-full flex-1 items-center justify-center px-5 pt-36 pb-12 sm:px-8 sm:pt-40 sm:pb-16">
        <section
          className="my-6 w-full max-w-[560px] rounded-3xl border border-[#becfe9]/20 bg-gradient-to-br from-[#142136] to-[#09101d] p-7 text-center shadow-[0_28px_100px_rgba(0,0,0,0.45)] sm:p-11"
          aria-labelledby="access-heading"
        >
          <p className="text-[10px] font-extrabold tracking-[.18em] text-[#ffdc89]">
            ✦ &nbsp; OPEN ACCESS
          </p>
          <h1 id="access-heading" className="mt-4 text-4xl font-bold leading-[1.04] tracking-[-.06em] sm:text-5xl">
            Your free workspace is ready.
          </h1>
          <p className="mt-5 text-[13px] leading-7 text-[#a8b4c7]">
            Access all 70 interactive AI prompts, seven modules, your guided seven-day action plan,
            and browser-based progress tracking. No sign-up, email, or payment is required.
          </p>
          <Link
            to="/toolkit"
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#eeb143] to-[#ffdc89] px-7 text-[13px] font-extrabold text-[#111827] shadow-[0_8px_25px_rgba(245,185,66,.17)] transition hover:brightness-105"
          >
            Open Free Workspace <span aria-hidden="true" className="text-lg">→</span>
          </Link>
          <p className="mt-5 text-[10px] leading-5 text-[#8391a6]">
            Your work stays in this browser unless you export a backup.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
