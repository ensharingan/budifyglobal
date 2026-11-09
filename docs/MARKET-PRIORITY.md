# Market priority (draft, 9 Nov 2026)

Ranking of target markets by how quickly Budify can win paying clubs. Based on web research on 9 Nov 2026; **not legal advice** and not a substitute for the per-market counsel review in `COMPLIANCE-ASSUMPTIONS.md`.

## Ranking

| # | Market | Verdict | Why |
|---|---|---|---|
| 1 | **South Africa (ZA)** | Lowest-hanging fruit overall (already selling) | Home market, live product, ZAR pricing and local payments. Private-club model fits Budify. Rules still moving: draft Cannabis for Private Purposes regulations were published Feb 2026 (comments closed 5 Mar 2026); final status not verified. |
| 2 | **Germany (DE)** | Best *new* country | 474 approved cultivation associations (up 62% from 293 in Jul 2025; 908 applications, 90 rejected, 9 revoked). Non-profit, max 500 adult members, 25 g/day and 50 g/month limits, licensed per state (NRW 138, Lower Saxony 99, BW 38). Membership records, quantity limits and audit trails are exactly Budify's product. Hard parts: GDPR, German-language UX, low revenue per club (EUR 29/49 plan fits). |
| 3 | **Spain (ES)** | Promising, unverified | Association-club model is the closest fit, but supply is tolerated, not legalised. The only source read was a 2015 TNI briefing, so current status and club numbers are **not verified**. Needs fresh research before any spend. |
| 4 | **Netherlands (NL)** | Niche | About 570 coffeeshops; 10-city experiment with a closed supply chain. POS can enforce 5 g per sale and 500 g stock caps and record licensed-grower sourcing. Rules vary by municipality; small customer base. |
| 5 | **United States (US)** | Big but hard | Medical cannabis moved to Schedule III on 23 Apr 2026; adult-use not rescheduled (new DEA hearing began 29 Jun 2026). State seed-to-sale integrations and crowded competition make it expensive to enter. |
| 6 | **Thailand (TH)** | Avoid for now | Medical-only with prescription (PT33) and on-site practitioner. Of 8,636 shops whose licences expired in 2025, only 1,339 applied to renew. Shrinking market; source was partly promotional. |
| 7 | **Czech Republic** (phase 2) | Not yet | Possession and 3-plant home grow only since 1 Jan 2026. Social clubs and retail are not permitted; clubs possibly 2027-28 (discussion only). |
| - | CA, CH, GB, AU | Not researched this round | Keep current config; research before prioritising. |

## Payments (Netcash)

- Netcash card payments are processed in **ZAR only** and Netcash "does not offer foreign exchange conversions". International cards work if 3D Secure; settlement is next business day in ZAR.
- So: show USD list price plus a ZAR equivalent and charge ZAR for South African customers. Charging in USD/EUR/GBP etc. needs a different processor.
- The ZAR and USD price lists imply different exchange rates (Starter R499 / USD 39 = 12.8; Growth R999 / USD 59 = 16.9), so one conversion rate will misprice one plan. Decide one rate source and rounding rule.
- A PayFast application for Budify was declined on 3 Oct 2026. Ask Netcash and any international processor about acceptable use for cannabis-sector *software* before building checkout.

## Sources

- [Germany: 474 approved clubs](https://themarijuanaherald.com/2026/09/germany-has-approved-474-cannabis-clubs-up-62-since-last-summer/)
- [Thailand 2026 medical-only rules](https://thethaiger.com/guides/cannabis/cannabis-thailand-2026-medical-rules)
- [US April 2026 rescheduling (Foley Hoag)](https://foleyhoag.com/news-and-insights/publications/alerts-and-updates/2026/april/doj-immediately-reschedules-state-licensed-medical-cannabis-to-schedule-iii-and-restarts-the-clock/)
- [Czech 2026 law](https://www.expats.cz/czech-news/article/inside-czechia-s-2026-cannabis-laws-how-much-can-you-legally-grow-and-possess)
- [Netherlands 2026 status](https://cannabis-europa.com/insights/is-cannabis-legal-in-netherlands/)
- [Netcash card payments](https://netcash.co.za/pay-now/credit-cards/)
- [South Africa draft regulations (EWN)](https://www.ewn.co.za/2026/02/04/new-draft-rules-aim-to-end-south-africa-s-cannabis-confusion)
- [Spain clubs (TNI, 2015, outdated)](https://www.tni.org/en/publication/the-legal-landscape-for-cannabis-social-clubs-in-spain)
