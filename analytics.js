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

  window.gtag("js", new Date());
  window.gtag("config", measurementId);

  const googleTag = document.createElement("script");
  googleTag.async = true;
  googleTag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(googleTag);
})(window, document);
