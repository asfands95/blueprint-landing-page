import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "./-site-page";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Get Free Access | Digitalivez" },
      { name: "description", content: "Register for free access to the Digitalivez Income Automation System." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: SignupPage,
});

function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/session", { credentials: "same-origin", cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((session) => {
        if (active && session?.ok) window.location.replace("/toolkit");
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, acceptedTerms, website: "" }),
      });
      const result = await response.json() as { ok?: boolean; redirect?: string; message?: string };
      if (!response.ok || !result.ok) {
        setMessage(result.message || "We couldn't create your access. Please try again.");
        setBusy(false);
        return;
      }
      window.location.assign(result.redirect || "/toolkit");
    } catch {
      setMessage("Connection issue. Please check your internet and try again.");
      setBusy(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#080d17] text-[#f8f7f3]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_0%,rgba(57,97,171,0.23),transparent_76%)]" />
      <SiteHeader />
      <main className="relative z-10 flex w-full flex-1 items-center justify-center px-5 pt-32 pb-12 sm:px-8 sm:pt-36 sm:pb-16">
        <section className="my-6 w-full max-w-[560px] rounded-3xl border border-[#becfe9]/20 bg-gradient-to-br from-[#142136] to-[#09101d] p-7 shadow-[0_28px_100px_rgba(0,0,0,0.45)] sm:p-11" aria-labelledby="access-heading">
          <p className="text-center text-[10px] font-extrabold tracking-[.18em] text-[#ffdc89]">✦ &nbsp; FREE MEMBER ACCESS</p>
          <h1 id="access-heading" className="mt-4 text-center text-4xl font-bold leading-[1.04] tracking-[-.06em] sm:text-5xl">Your system starts here.</h1>
          <p className="mt-5 text-center text-[13px] leading-7 text-[#a8b4c7]">
            Enter your name and email to unlock all 70 AI prompts, seven modules, and the guided seven-day action plan. Your individual access is created only after your details are successfully saved.
          </p>
          <form className="mt-8 space-y-5" onSubmit={submit}>
            <div>
              <label htmlFor="signup-name" className="mb-2 block text-[12px] font-semibold text-[#e7edf5]">Your name</label>
              <input id="signup-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={80} value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter your full name" className="min-h-12 w-full rounded-xl border border-[#becfe9]/20 bg-[#080f1a] px-4 text-[13px] text-white outline-none transition placeholder:text-[#718096] focus:border-[#ffdc89]" />
            </div>
            <div>
              <label htmlFor="signup-email" className="mb-2 block text-[12px] font-semibold text-[#e7edf5]">Email address</label>
              <input id="signup-email" name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="min-h-12 w-full rounded-xl border border-[#becfe9]/20 bg-[#080f1a] px-4 text-[13px] text-white outline-none transition placeholder:text-[#718096] focus:border-[#ffdc89]" />
            </div>
            <label className="flex items-start gap-3 text-[11px] leading-5 text-[#a8b4c7]">
              <input type="checkbox" required checked={acceptedTerms} onChange={(event) => setAcceptedTerms(event.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#eeb143]" />
              <span>I agree to receive my free access details and relevant Digitalivez updates. I can unsubscribe from marketing emails at any time.</span>
            </label>
            <div aria-live="polite" role="status" className="min-h-5 text-[12px] text-[#ffb6a8]">{message}</div>
            <button type="submit" disabled={busy} className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#eeb143] to-[#ffdc89] px-7 text-[13px] font-extrabold text-[#111827] shadow-[0_8px_25px_rgba(245,185,66,.17)] transition hover:brightness-105 disabled:cursor-wait disabled:opacity-65">
              {busy ? "Creating your access…" : "Get Free Access"} <span aria-hidden="true" className="text-lg">→</span>
            </button>
          </form>
          <p className="mt-5 text-center text-[10px] leading-5 text-[#8391a6]">Your details create your individual access session. The toolkit itself stays in your browser.</p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
