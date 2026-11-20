const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() ?? "";
const consentScript = `(() => {
  const cookieName = "digitalivez_analytics_consent";
  const measurementId = ${JSON.stringify(measurementId)};
  const banner = document.getElementById("digitalivez-cookie-consent");
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  const savedChoice = document.cookie.match(/(?:^|;\\s*)digitalivez_analytics_consent=(accepted|rejected)(?:;|$)/)?.[1];
  let analyticsLoaded = false;
  let lastPage = "";
  let analyticsScript;

  if (savedChoice) banner.hidden = true;
  if (savedChoice === "accepted") loadAnalytics();

  function saveChoice(choice) {
    document.cookie = cookieName + "=" + choice + "; Path=/; Max-Age=15552000; SameSite=Lax" + secure;
    banner.hidden = true;
    if (choice === "accepted") loadAnalytics();
    else stopAnalytics();
  }

  function loadAnalytics() {
    if (!/^G-[A-Z0-9]+$/.test(measurementId) || analyticsLoaded) return;
    analyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", measurementId, { send_page_view: false });
    analyticsScript = document.createElement("script");
    analyticsScript.async = true;
    analyticsScript.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
    document.head.appendChild(analyticsScript);
    sendPageView();
  }

  function sendPageView() {
    if (!analyticsLoaded) return;
    const page = window.location.pathname + window.location.search;
    if (page === lastPage) return;
    lastPage = page;
    window.gtag("event", "page_view", {
      page_path: page,
      page_location: window.location.href,
      page_title: document.title
    });
  }

  function stopAnalytics() {
    if (analyticsLoaded) window.gtag("consent", "update", { analytics_storage: "denied" });
    analyticsScript?.remove();
    analyticsScript = undefined;
    analyticsLoaded = false;
    lastPage = "";
    window.gtag = undefined;
    window.dataLayer = [];
    document.cookie.split(";").forEach((entry) => {
      const name = entry.trim().split("=")[0];
      if (/^_ga(?:_|$)|^_gid$|^_gat/.test(name)) {
        document.cookie = name + "=; Path=/; Max-Age=0; SameSite=Lax" + secure;
      }
    });
  }

  const originalPushState = history.pushState.bind(history);
  const originalReplaceState = history.replaceState.bind(history);
  history.pushState = function (...args) {
    originalPushState(...args);
    sendPageView();
  };
  history.replaceState = function (...args) {
    originalReplaceState(...args);
    sendPageView();
  };
  window.addEventListener("popstate", sendPageView);

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const choiceButton = target.closest("[data-cookie-choice]");
    if (choiceButton) {
      saveChoice(choiceButton.getAttribute("data-cookie-choice"));
      return;
    }
    if (target.closest("[data-cookie-settings]")) {
      event.preventDefault();
      banner.hidden = false;
    }
  });
})();`;

export function CookieConsent() {
  return (
    <>
      <section
        id="digitalivez-cookie-consent"
        className="cookie-consent"
        aria-label="Cookie consent options"
        suppressHydrationWarning
      >
        <div className="cookie-consent-copy">
          <p className="cookie-consent-title">Your privacy matters</p>
          <p className="cookie-consent-description">
            We use essential cookies to run this site. Google Analytics helps us understand site
            usage; it stays off unless you allow it. Read our{" "}
            <a href="/privacy-policy">Privacy Policy</a>.
          </p>
        </div>
        <div className="cookie-consent-actions">
          <button className="cookie-consent-reject" data-cookie-choice="rejected" type="button">
            Reject optional
          </button>
          <button className="cookie-consent-accept" data-cookie-choice="accepted" type="button">
            Allow cookies and analytics
          </button>
        </div>
      </section>
      <script dangerouslySetInnerHTML={{ __html: consentScript }} />
    </>
  );
}
