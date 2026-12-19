# H8: researching hotel prices for the 106 guides with no Comfort figure (proposal, 2026-12-18)

Jeff asked: "for the 106, can you research them?" Yes. Agoda and Google Hotels are already used up for these guides (tiers, then the pooled typical price), so the research needs other sources. A different source counts as a different method (CLAUDE.md 4.2), so every figure found this way is stored as a labelled estimate (`hotel.est` with the source and date). It is never shown as a measured price. This needs Jeff's OK before any research starts (CLAUDE.md 4.1.3).

## The 106

- **74 with nothing measured:** no hotel price on the card today, and no daily cost after the write.
- **30 with only a "Typical price":** the card is fine. The estimator can use the typical price as its Comfort figure in the math, so these may need no research. Decide in question 3.
- **2 with no Comfort tier:** Blantyre (Budget measured), Gustavia (Luxury measured).

The 74 group by why Agoda and Google have too few hotels:

| Group | Guides | Likely source |
|---|---|---|
| Sanctions: Iran | Tehran, Isfahan, Shiraz, Yazd, Kashan, Tabriz, Mashhad, Kerman, Kermanshah, Hamadan, Qom | Iranian booking sites that quote foreigner rates in USD; hotels' own rate cards |
| Sanctions: Cuba | Havana, Trinidad, Cienfuegos, Santiago de Cuba, Baracoa | hotel chains' own sites (Meliá, Iberostar); state hotel sites |
| Small Chinese cities | Anshun, Datong, Enshi, Fenghuang, Huangshan, Jianshui, Kaifeng, Kangding, Kashgar, Manzhouli, Tai'an, Turpan, Wuyishan, Zhangye, Zhaoqing, Zhoushan | Trip.com, checked slowly in a browser (like the Klook fare check) |
| Small islands and territories | Funafuti, Yaren, Tarawa, Majuro, Weno, Stanley, Jamestown, Saint-Pierre, Brades, The Valley, Cockburn Town, Moroni, Saint Martin's Island | each hotel's own published rates (few hotels, each checked) |
| Conflict, closed or hard-to-reach places | Aleppo, Damascus, Sana'a, Mogadishu, Kabul, Bamyan, Khartoum, Port Sudan, Tripoli, Bangui, Goma, Karbala, Najaf, Hebron, Nablus, Pyongyang, Timbuktu, Agadez | own rates or dated press where they exist; **many will honestly stay empty** (Pyongyang hotels are sold only inside tour packages) |
| Other African and Asian towns | Asmara, Axum, Bahir Dar, Gondar, Harar, Mek'ele, Bamako, Niamey, N'Djamena, Bissau, Bujumbura, Cyangugu, Gisenyi, Cap-Haïtien, Cape Coast, Kumasi, Libreville, Malabo, Monrovia, Porto-Novo, Yamoussoukro, Ziguinchor, Nouakchott, Osogbo, Lamu, Maun, Pemba, Antsiranana, Morondava, Laayoune, Djanet, Ghardaïa, Tamanrasset, Timimoun, Kairouan, Ashgabat, Urganch, Sergiyev Posad, Siddharthanagar, Srimangal, El Chaltén | hotels' own sites; dated reviews; Booking.com or Expedia only as single manual look-ups, never bulk scraping |

(Some guides could fit two groups; each is listed once.)

## Proposed rule (for approval)

1. **What counts:** a hotel's current published nightly rate for a standard double room, from its own site or a booking site checked by hand, dated within 12 months. The price is taken after tax where shown. Otherwise the guide's tax factor is applied, and where there is none, the figure is marked "before tax".
2. **How many:** at least 3 hotels per figure. Fewer than 3 means no figure; the guide stays empty and is logged.
3. **What it gives:** one "typical price" per guide (the median), not three tiers, and no seasons. It is stored as `hotel.est` with the source and date, and used only inside the cost estimator. The card keeps saying too few hotels are listed online, unless Jeff wants the card to show "Estimated typical price" with the label.
4. **Batches** of 25 guides, with each figure's hotels and sources logged in a research file.
5. **Searches:** web search runs out at about 200 per session, and these guides need roughly 3 to 6 searches each, so expect 3 to 4 sessions. SerpApi is not used, because Google already came up short here.

## Questions for Jeff

1. Is this rule OK (at least 3 hotels, any source checked by hand, labelled estimate, math only)?
2. Should the card show the estimate ("Estimated typical price, few hotels online") or keep saying too few hotels are listed?
3. Should the 30 typical-price guides and the 2 single-tier guides be covered by the estimator change (math uses the nearest measured figure) instead of research? Recommended: yes.
4. Should the write wait for this research (one write, recommended), or go now with the 74 left out of the daily cost until their research lands?
