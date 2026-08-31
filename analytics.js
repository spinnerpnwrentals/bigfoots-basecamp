(function initializeGoogleAnalytics(window, document) {
  "use strict";

  const measurementId = "G-N6NTKT2NXG";

  if (window.__bigfootsBasecampAnalyticsInitialized) {
    return;
  }

  window.__bigfootsBasecampAnalyticsInitialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };

  function trackEvent(eventName, parameters = {}) {
    if (typeof window.gtag !== "function") {
      return;
    }

    try {
      window.gtag("event", eventName, parameters);
    } catch {
      // Analytics must never interrupt a guest action.
    }
  }

  window.basecampAnalytics = Object.freeze({ trackEvent });

  const bookingEvents = new Set([
    "airbnb_click",
    "vrbo_click",
    "booking_com_click",
    "direct_booking_click"
  ]);

  document.addEventListener("click", (event) => {
    const link = event.target?.closest?.("a[data-analytics-event]");
    if (!link || !bookingEvents.has(link.dataset.analyticsEvent)) {
      return;
    }

    trackEvent(link.dataset.analyticsEvent, {
      page_path: window.location.pathname,
      link_url: link.href,
      link_text: link.textContent.trim(),
      link_location: link.dataset.linkLocation || "booking_page",
      booking_platform: link.dataset.bookingPlatform
    });
  });

  window.gtag("js", new Date());
  window.gtag("config", measurementId);

  const googleTag = document.createElement("script");
  googleTag.async = true;
  googleTag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(googleTag);
})(window, document);
