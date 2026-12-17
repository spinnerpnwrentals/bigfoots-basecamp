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

  function illustrationFor(status, message) {
    // Only distinguish artwork within statuses already classified by the server.
    if (status === "severe") return /\bchains (?:are )?required (?:on|for) all vehicles\b/i.test(message) ? "all-chains" : "closed";
    if (status === "required") return /\bchains?\b/i.test(message) ? "chains" : "traction";
    if (status === "advised") return "traction";
    return status === "clear" ? "clear" : "unknown";
  }

  function render(report) {
    const stale = report && Date.now() >= report.expiresAt;

    for (const card of widget.querySelectorAll("[data-pass-direction]")) {
      const observation = report?.directions[card.dataset.passDirection];
      card.dataset.status = stale ? "unknown" : observation?.status ?? "unknown";
      const restriction = card.querySelector(".pass-restriction");
      const icon = illustrationFor(card.dataset.status, observation?.message);
      restriction.querySelector("use").setAttribute("href", `#pass-icon-${icon}`);
      restriction.querySelector("span").textContent = observation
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
