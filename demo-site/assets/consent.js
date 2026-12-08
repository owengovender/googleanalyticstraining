// Training example only. A production consent solution requires jurisdictional
// review, a complete preference centre, withdrawal controls and a documented CMP.
(function () {
  const STORAGE_KEY = "ogcs_demo_analytics_consent";
  const banner = document.getElementById("consent-banner");
  const saved = localStorage.getItem(STORAGE_KEY);

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  // Default denied before the Google tag can be loaded.
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    wait_for_update: 500
  });

  function applyConsent(granted) {
    window.gtag("consent", "update", {
      analytics_storage: granted ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    localStorage.setItem(STORAGE_KEY, granted ? "granted" : "denied");
    window.dispatchEvent(new CustomEvent("ogcs:consent-updated", {
      detail: { analytics: granted ? "granted" : "denied" }
    }));
    if (banner) banner.hidden = true;
    if (granted && typeof window.loadOgcsAnalytics === "function") {
      window.loadOgcsAnalytics();
    }
  }

  if (saved === "granted" || saved === "denied") {
    applyConsent(saved === "granted");
  } else if (banner) {
    banner.hidden = false;
  }

  document.getElementById("accept-analytics")?.addEventListener("click", () => applyConsent(true));
  document.getElementById("reject-analytics")?.addEventListener("click", () => applyConsent(false));
})();
