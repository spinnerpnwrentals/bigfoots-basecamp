(() => {
  const widget = document.querySelector("[data-pass-report]");
  const summary = widget.querySelector("[data-pass-summary]");
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short"
  });
  const unavailable = "Current road restrictions unavailable.";

  function render(report) {
    const stale = report && Date.now() >= report.expiresAt;

    for (const card of widget.querySelectorAll("[data-pass-direction]")) {
      const observation = report?.directions[card.dataset.passDirection];
      card.dataset.status = stale ? "unknown" : observation?.status ?? "unknown";
      card.querySelector(".pass-restriction").textContent = observation
        ? (stale ? `Last reported: ${observation.message}` : observation.message)
        : unavailable;
    }

    const reportDetails = report ? [
      stale ? "Stale WSDOT report. Verify current restrictions with WSDOT." : "Source: WSDOT",
      `Reported ${formatter.format(new Date(report.reportedAt))}`,
      report.road && `Road surface: ${report.road}`,
      report.weather && `Weather: ${report.weather}`
    ].filter(Boolean).join(" · ") : "Source: WSDOT";
    summary.textContent = reportDetails;
  }

  let expiryTimer;
  async function refresh() {
    try {
      const response = await fetch("/.netlify/functions/snoqualmie-pass", {
        signal: AbortSignal.timeout(10000)
      });
      if (!response.ok) throw new Error("Pass report unavailable");
      const report = await response.json();
      render(report);
      clearTimeout(expiryTimer);
      if (report.expiresAt > Date.now()) {
        expiryTimer = setTimeout(() => render(report), report.expiresAt - Date.now());
      }
    } catch {
      clearTimeout(expiryTimer);
      render(null);
    }
  }

  refresh();
  setInterval(refresh, 5 * 60 * 1000);
})();
