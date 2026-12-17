const feed = "https://www.wsdot.wa.gov/traffic/api/MountainPassConditions/rss.aspx";
const passLink = "https://wsdot.com/travel/real-time/mountainpasses/snoqualmie";
const maxReportAge = 4 * 60 * 60 * 1000;

function decodeEntities(text) {
  const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", deg: "°" };
  return text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, code) => {
    if (!code.startsWith("#")) return entities[code] ?? entity;
    const value = code.startsWith("#x") ? parseInt(code.slice(2), 16) : Number(code.slice(1));
    return value <= 0x10ffff ? String.fromCodePoint(value) : entity;
  });
}

function itemField(item, field) {
  return item.match(new RegExp(`<${field}>([\\s\\S]*?)</${field}>`))?.[1]?.trim();
}

function statusFor(message) {
  if (/\b(?:road|pass|i-90) (?:is )?closed\b|^closed\b|\bclosed (?:in both directions|to all traffic)\b/i.test(message)) return "severe";
  if (/\bchains (?:are )?required (?:on|for) all vehicles\b/i.test(message) && !/\bexcept\b/i.test(message)) return "severe";
  if (/\bchains (?:are )?required\b|\btraction tires (?:are )?required\b/i.test(message)) return "required";
  if (/\btraction tires (?:are )?advised\b/i.test(message)) return "advised";
  if (/^no restrictions\.?$/i.test(message)) return "clear";
  return "unknown";
}

function parseReport(xml, now) {
  const item = (xml.match(/<item\b[^>]*>[\s\S]*?<\/item>/gi) ?? []).find((entry) =>
    itemField(entry, "title") === "Snoqualmie Pass I-90" && itemField(entry, "link") === passLink
  );
  if (!item) return null;

  const reportedAt = Date.parse(itemField(item, "pubDate"));
  const description = itemField(item, "description");
  if (!description || !Number.isFinite(reportedAt) || reportedAt > now) return null;

  // WSDOT's RSS description groups each observation under a bold field label.
  const fields = new Map();
  const html = decodeEntities(description);
  for (const [, label, value] of html.matchAll(/<strong>\s*(Eastbound|Westbound|Conditions:|Weather:)\s*<\/strong>([\s\S]*?)(?=<strong>|$)/gi)) {
    fields.set(label.toLowerCase(), decodeEntities(value.replace(/<br\s*\/?\s*>/gi, " ").replace(/<[^>]*>/g, "")).trim());
  }

  const directions = Object.fromEntries(["eastbound", "westbound"].map((direction) => {
    const message = fields.get(direction);
    return [direction, message ? { message, status: statusFor(message) } : null];
  }));
  if (!directions.eastbound && !directions.westbound) return null;

  return {
    directions,
    road: fields.get("conditions:") || null,
    weather: fields.get("weather:") || null,
    reportedAt: new Date(reportedAt).toISOString(),
    expiresAt: reportedAt + maxReportAge
  };
}

function response(statusCode, body, maxAge = 0) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Netlify-CDN-Cache-Control": maxAge ? `public, durable, s-maxage=${maxAge}` : "no-store"
    },
    body: JSON.stringify(body)
  };
}

exports.handler = async () => {
  try {
    const upstream = await fetch(feed, { signal: AbortSignal.timeout(7000) });
    if (!upstream.ok) return response(502, { error: "WSDOT feed unavailable" });

    const now = Date.now();
    const report = parseReport(await upstream.text(), now);
    if (!report) return response(503, { error: "WSDOT observation unavailable" });

    const remaining = Math.floor((report.expiresAt - now) / 1000);
    return response(200, report, Math.max(0, Math.min(120, remaining)));
  } catch {
    return response(502, { error: "WSDOT feed unavailable" });
  }
};
