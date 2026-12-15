/* Links for a saved trip item (trip_items row), used by itinerary.html and trip.html.
   1) "Get directions":
   builds a Google Maps directions link from the map link saved with the item, so the
   destination is the same place the item's own map link opens:
   - a search link with a place ID (eat / coffee / drink picks) keeps the place ID;
   - a landmark link with a checked pin (/search/<name>/@lat,lng) goes to that pin;
   - anything else (places to stay, items with no map link) searches name, area, city, country.
   No starting point is given, so Google starts from the person's current location.
   2) GetYourGuide tour link for a saved day trip (NRA_tripTours, below). */
(function(){
  function directionsHref(item, city, country){
    const base = "https://www.google.com/maps/dir/?api=1&destination=";
    const url = String((item && item.map_url) || "");
    try {
      if (url) {
        const u = new URL(url);
        const q = u.searchParams.get("query");
        if (q) {
          const pid = u.searchParams.get("query_place_id");
          return base + encodeURIComponent(q) + (pid ? "&destination_place_id=" + encodeURIComponent(pid) : "");
        }
        const at = u.pathname.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
        if (at) return base + encodeURIComponent(at[1] + "," + at[2]);
      }
    } catch (e) { /* not a usable link: fall back to a search by name */ }
    const parts = [item && item.name, item && item.kind === "place" ? item.hood : "", city || (item && item.city), country || (item && item.country)]
      .map(s => String(s || "").trim()).filter(Boolean);
    return base + encodeURIComponent(parts.join(", "));
  }
  window.NRA_directionsHref = directionsHref;

  /* GetYourGuide tour link for a saved day trip: the same place page the city guide's day-trip
     card uses (`gyg` in citydata/<slug>.json daytrips) plus our partner ID. A trip with no place
     page gets no link, never a name search (decisions.md 2026-11-20). Partner ID is the one in
     city-main.js (GYG_PARTNER_ID). `cmp` says which page the click came from. */
  const GYG_PARTNER_ID = "NCT4RBD";
  let indexP = null;
  const toursP = {};
  function loadTours(city){
    const key = String(city || "").toLowerCase();
    if (!key) return Promise.resolve({});
    if (!indexP) indexP = fetch("citydata/_index.json").then(r => r.ok ? r.json() : {}).then(j => j.slug || {}).catch(() => ({}));
    if (!toursP[key]) toursP[key] = indexP.then(slugs => {
      const name = Object.keys(slugs).find(n => n.toLowerCase() === key);
      if (!name) return {};
      return fetch("citydata/" + slugs[name] + ".json").then(r => r.ok ? r.json() : {}).then(rec => {
        const out = {}, dt = rec.daytrips || {};
        ["half", "full"].forEach(k => (dt[k] || []).forEach(t => { if (t && t.name && t.gyg) out[t.name.toLowerCase()] = t.gyg; }));
        return out;
      });
    }).catch(() => ({}));
    return toursP[key];
  }
  function tourHref(gyg, cmp){
    return gyg ? gyg + (gyg.includes("?") ? "&" : "?") + "partner_id=" + GYG_PARTNER_ID + "&utm_medium=online_publisher&cmp=" + encodeURIComponent(cmp || "itinerary") : "";
  }
  window.NRA_tripTours = { load: loadTours, href: tourHref };
})();
