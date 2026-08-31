(function initializeGoogleAnalytics(window, document) {
  "use strict";

  const measurementId = "G-N6NTKT2NXG";
  const ownerModeStorageKey = "bigfoots_basecamp_owner_mode";
  const ownerModeParameter = new URLSearchParams(window.location.search).get("owner-mode");
  let ownerModeEnabled = ownerModeParameter === "on";

  try {
    if (ownerModeParameter === "on") {
      window.localStorage.setItem(ownerModeStorageKey, "true");
    } else if (ownerModeParameter === "off") {
      window.localStorage.removeItem(ownerModeStorageKey);
      ownerModeEnabled = false;
    } else {
      ownerModeEnabled = window.localStorage.getItem(ownerModeStorageKey) === "true";
    }
  } catch {
    // An explicit URL setting still applies to this visit when storage is unavailable.
  }

  if (ownerModeParameter === "on" || ownerModeParameter === "off") {
    try {
      const cleanUrl = new URL(window.location.href);
      cleanUrl.searchParams.delete("owner-mode");
      window.history.replaceState(
        window.history.state,
        "",
        `${cleanUrl.pathname}${cleanUrl.search}${cleanUrl.hash}`
      );
    } catch {
      // URL cleanup must never interrupt the site or analytics initialization.
    }
  }

  window.basecampOwnerMode = Object.freeze({
    enabled: ownerModeEnabled,
    storageKey: ownerModeStorageKey
  });
  window[`ga-disable-${measurementId}`] = ownerModeEnabled;

  if (ownerModeEnabled) {
    return;
  }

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
