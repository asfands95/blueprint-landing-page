import { useState, type FormEvent } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "./-site-page";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create Free Access | Digitalivez" },
      {
        name: "description",
        content: "Create free access to the Digitalivez Income Automation System and its 70 interactive AI prompts.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: SignupPage,
});

function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, acceptedTerms, website }),
      });
      const result = (await response.json().catch(() => ({}))) as {
        message?: string;
        redirect?: string;
      };
      if (!response.ok) {
        throw new Error(result.message || "We couldn't create your access. Please try again.");
      }
      window.location.assign(result.redirect || "/toolkit");
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );
      setBusy(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#080d17] text-[#f8f7f3]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_0%,rgba(57,97,171,0.23),transparent_76%)]" />
      <SiteHeader />

      <main className="relative z-10 flex w-full flex-1 items-center justify-center px-5 py-8 sm:py-12">
      <section
        className="my-2 w-full max-w-[510px] rounded-3xl border border-[#becfe9]/20 bg-gradient-to-br from-[#142136] to-[#09101d] p-6 shadow-[0_28px_100px_rgba(0,0,0,0.45)] sm:p-11"
        aria-labelledby="signup-heading"
      >
        <p className="text-[10px] font-extrabold tracking-[.18em] text-[#ffdc89]">
          ✦ &nbsp; YOUR NEXT STEP STARTS HERE
        </p>
        <h1
          id="signup-heading"
          className="mt-4 text-4xl font-bold leading-[1.04] tracking-[-.06em] sm:text-5xl"
        >
          Create your <span className="text-[#ffdc89]">free access.</span>
        </h1>
        <p className="mt-4 text-[13px] leading-7 text-[#a8b4c7]">
          Open the Digitalivez Income Automation System: 70 interactive AI prompts, seven modules,
          and a guided seven-day action plan. No payment or subscription is required.
        </p>

        <form className="mt-7 grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-[11px] font-bold text-[#d9e1ed]">
            Your name
            <input
              className="min-h-12 w-full rounded-xl border border-[#becfe9]/20 bg-[#030912]/60 px-4 text-[13px] text-white outline-none placeholder:text-[#66758c] focus:border-[#f5b942]"
              type="text"
              name="name"
              autoComplete="name"
              maxLength={80}
              placeholder="Enter your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </label>
          <label className="grid gap-2 text-[11px] font-bold text-[#d9e1ed]">
            Email address
            <input
              className="min-h-12 w-full rounded-xl border border-[#becfe9]/20 bg-[#030912]/60 px-4 text-[13px] text-white outline-none placeholder:text-[#66758c] focus:border-[#f5b942]"
              type="email"
              name="email"
              autoComplete="email"
              maxLength={254}
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="signup-company">Leave this field empty</label>
            <input
              id="signup-company"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>

          <label className="flex items-start gap-2.5 text-[11px] leading-6 text-[#a8b4c7]">
            <input
              className="mt-1 h-4 w-4 shrink-0 accent-[#f5b942]"
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
              required
            />
            <span>
              I agree to the{" "}
              <Link
                className="text-[#ffdc89] underline underline-offset-4"
                to="/terms-and-conditions"
              >
                Terms &amp; Conditions
              </Link>{" "}
              and acknowledge the{" "}
              <Link
                className="text-[#ffdc89] underline underline-offset-4"
                to="/privacy-policy"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          {error ? (
            <p className="text-xs text-red-300" role="alert">
              {error}
            </p>
          ) : null}

          <button
            className="flex min-h-12 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#eeb143] to-[#ffdc89] px-5 text-[13px] font-extrabold text-[#111827] shadow-[0_8px_25px_rgba(245,185,66,.17)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={busy || !acceptedTerms}
          >
            {busy ? "Creating your access…" : "Create Free Access"}
            <span aria-hidden="true" className="text-lg">→</span>
          </button>
        </form>

        <p className="mt-4 text-center text-[10px] leading-5 text-[#8391a6]">
          Your name and email create your access record. This form does not subscribe you to
          promotional emails.
        </p>
        <div className="my-6 flex items-center gap-3 text-[9px] font-extrabold tracking-[.13em] text-[#728198]">
          <span className="h-px flex-1 bg-white/10" />
          ALREADY REGISTERED?
          <span className="h-px flex-1 bg-white/10" />
        </div>
        <p className="text-center text-[11px] leading-6 text-[#a8b4c7]">
          Enter the same email address above to reopen your free access on this browser.
        </p>
      </section>
      </main>

      <SiteFooter />
    </div>
  );
}
