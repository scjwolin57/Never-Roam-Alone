/* "Get directions" for a saved trip item (trip_items row), used by itinerary.html and trip.html.
   Builds a Google Maps directions link from the map link saved with the item, so the
   destination is the same place the item's own map link opens:
   - a search link with a place ID (eat / coffee / drink picks) keeps the place ID;
   - a landmark link with a checked pin (/search/<name>/@lat,lng) goes to that pin;
   - anything else (places to stay, items with no map link) searches name, area, city, country.
   No starting point is given, so Google starts from the person's current location. */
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
})();
