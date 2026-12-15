// Netlify serverless function: today's exchange rates (USD base) for the city guide's
// currency converter and cost cards.
//
// Why: visitors' browsers used to call open.er-api.com directly. Now only this function
// does, and Netlify's CDN keeps its answer for 12 hours (durable cache, shared by every
// edge node), so the upstream service sees a handful of calls a day however busy the site is.
// ExchangeRate-API's open service updates once a day, needs no key and is free, on two
// terms: a "Rates By Exchange Rate API" link on any page showing its rates (city-main.js,
// beside the converter) and fair use, which this caching keeps us well inside.
// https://www.exchangerate-api.com/docs/free  (checked 2026-12-15)
//
// Endpoint: /.netlify/functions/fx-rates   ->   { result:"success", updated, rates:{ EUR:0.92, ... } }

exports.handler = async () => {
  try {
    const r = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!r.ok) return fail();
    const d = await r.json();
    if (!d || d.result !== "success" || !d.rates) return fail();
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=3600",
        "Netlify-CDN-Cache-Control": "public, durable, s-maxage=43200, stale-while-revalidate=86400"
      },
      body: JSON.stringify({ result: "success", updated: d.time_last_update_utc || "", rates: d.rates })
    };
  } catch (e) {
    return fail();
  }
};

// The page keeps its built-in approximate rates when this fails; do not cache a failure.
function fail() {
  return {
    statusCode: 502,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    body: JSON.stringify({ result: "error" })
  };
}
