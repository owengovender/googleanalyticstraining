// GA4 direct-tag training example.
// Replace the placeholder with a TEST property's Measurement ID.
// If implementing through GTM instead, remove this direct loader and implement
// the same documented dataLayer events in GTM. Do not run both methods for the
// same events.
(function () {
  const MEASUREMENT_ID = "G-XXXXXXXXXX";
  let loaded = false;

  function loadOgcsAnalytics() {
    if (loaded || MEASUREMENT_ID === "G-XXXXXXXXXX") {
      if (MEASUREMENT_ID === "G-XXXXXXXXXX") {
        console.info("OGCS demo: add a test GA4 Measurement ID to enable collection.");
      }
      return;
    }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", MEASUREMENT_ID);

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(MEASUREMENT_ID);
    document.head.appendChild(script);
  }
  window.loadOgcsAnalytics = loadOgcsAnalytics;

  function sendEvent(name, params) {
    if (localStorage.getItem("ogcs_demo_analytics_consent") !== "granted") return;
    if (typeof window.gtag === "function") window.gtag("event", name, params || {});
  }

  document.addEventListener("DOMContentLoaded", function () {
    const servicePage = location.pathname.endsWith("/service.html") || location.pathname.endsWith("service.html");
    if (servicePage) sendEvent("view_service", {
      service_category: "analytics_training",
      content_group: "services"
    });

    document.querySelectorAll("[data-track-cta]").forEach(function (element) {
      element.addEventListener("click", function () {
        sendEvent("select_content", {
          content_type: "cta",
          item_id: element.getAttribute("data-track-cta")
        });
      });
    });

    const form = document.getElementById("demo-enquiry");
    if (form) {
      let started = false;
      form.addEventListener("focusin", function () {
        if (!started) {
          started = true;
          sendEvent("form_start", { form_name: "demo_enquiry" });
        }
      });
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        // This demo has no backend, so it must not claim a real lead was generated.
        // In production, emit generate_lead only after the server confirms success.
        const status = document.getElementById("form-status");
        if (status) status.textContent = "Demo submitted locally. No enquiry was transmitted.";
        sendEvent("demo_form_submit", {
          form_name: "demo_enquiry",
          demo_only: true
        });
      });
    }

    document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
      link.addEventListener("click", function () {
        sendEvent("click_to_call", { cta_location: "contact" });
      });
    });
  });

  if (localStorage.getItem("ogcs_demo_analytics_consent") === "granted") {
    loadOgcsAnalytics();
  }
})();
