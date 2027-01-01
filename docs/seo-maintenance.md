# SEO maintenance and keyword targeting

The public website uses existing product/service pages and location guides. Content should help a visitor choose hardware, understand installation requirements, or plan fleet operations. New location coverage needs accurate geography and useful local detail.

## Keyword ownership

| Search intent | Main guide |
| --- | --- |
| Car GPS tracker | `/gps-tracker-for-car` |
| Truck GPS tracking | `/truck-gps` |
| School bus GPS tracking | `/school-bus-gps` |
| Fuel monitoring system | `/fuel-monitoring-system` |
| Commercial vehicle tracking | `/commercial-vehicle-tracking` |
| 4G GPS tracker | `/4g-gps-tracker` |
| Fleet management software | `/software` |

`lib/seo/trackingSolutions.ts` selects relevant service guides from the operating sectors already recorded for a location. The same definitions supply local metadata keywords and visible links with device-selection guidance. Keyword arrays are trimmed and deduplicated case-insensitively. Existing useful aliases are retained.

Google does not use the meta-keywords tag for ranking. Use descriptive titles, useful headings and natural visible text; do not repeat phrases to meet a keyword-density target. Source: [Google supported meta tags](https://developers.google.com/search/docs/crawling-indexing/special-tags).

## Metadata rules

- Let the root title template append `NAVII GPS INDIA` once. Use an absolute title only when a page deliberately owns its full title.
- Each public page needs its own canonical and Open Graph URL, matching its sitemap URL.
- Shared layout social metadata defines image/card defaults. Page titles and descriptions flow to social previews rather than inheriting homepage text.
- Page-specific structured data must describe the visible page. Do not invent prices, review ratings, certifications, local offices or deployment guarantees.

## Automatic checks

Run `npm run seo:check:source`, `npm run lint`, `npm run build`, then `npm run seo:check`.

The final command includes `npm run seo:audit`, which reads the built sitemap and checks every listed public page for:

- Unique titles/descriptions, a single title brand and one H1.
- Self-canonical URLs, indexing directives and correct social previews.
- Valid JSON-LD and matching page/service schemas.
- Duplicate keyword entries, broken internal links and reachability from the homepage.

Every push and pull request runs the existing SEO and Build Quality workflow. It uploads `seo-audit.json` and `seo-audit.md` as a commit-specific GitHub Actions artifact retained for 30 days. The JSON inventory lists titles, descriptions, keywords, schemas and internal links for each public URL. Inspect findings before publishing further coverage.

The existing IndexNow workflow runs after successful main-branch validation, checks the production commit, and submits the production sitemap. Acceptance by IndexNow is a submission acknowledgement, not evidence of Google indexing or ranking. Measure Google impressions, clicks, queries and indexing separately in a verified Search Console property; no such performance data was supplied for this change.

## September 2026 correction baseline

The audit covered 851 public sitemap URLs. It found 452 repeated-brand titles, 11 missing canonicals and 705 inherited homepage social titles. Full link-graph validation also found 356 pages unreachable from the homepage. Corrections add entry links for the Delhi and international hubs, city links on standalone Northeast state pages, and a link between the two school-bus guides. No new location routes are introduced by this maintenance change.

## Uttar Pradesh town expansion

[Phase 2 batches 1–7](uttar-pradesh-phase-2.md) provide 150 reviewed town guides across all 75 districts, with explicit district mapping sources and authored route-planning content. The automatic route, keyword and sitemap generation is limited to these curated records. The UP town checks run in both source and production audit commands, including independent lookups and district identification for the two reviewed Lalganj towns, plus separate Bilaspur (Rampur) and Bisalpur (Pilibhit) mappings.

## Tamil Nadu district expansion

[Tamil Nadu Phase 1](tamil-nadu-phase-1.md) provides district-level GPS tracking guides for all 38 districts listed by the Government of Tamil Nadu portal. Automatic checks enforce the reviewed inventory, official district-source domains, unique content, local keywords, canonical URLs, Service and FAQ schema, sitemap inclusion and links from the Tamil Nadu state hub. The regional content groups are editorial navigation labels, not claims of an additional administrative tier.

[Tamil Nadu Phase 2](tamil-nadu-phase-2.md) adds 76 reviewed priority city and town guides—two within each of the 38 districts. The exact district-scoped route inventory is locked in the source checker, and every rendered page must remain reachable from the state hub and parent district while linking to its reviewed sibling town. This is curated priority coverage rather than an automatic page for every locality.

## Karnataka district expansion

[Karnataka Phase 1](karnataka-phase-1.md) provides district-level GPS tracking guides for all 31 districts in the current NIC/MeitY directory, including the current Bengaluru South name. Automatic checks enforce the locked inventory, official district-source domains, unique operational content, English and Kannada-intent local keywords, canonical URLs, Service and FAQ schema, sitemap inclusion and state-hub links. Regional content groups are editorial labels, not claims of an extra administrative tier.

[Karnataka Phase 2](karnataka-phase-2.md) adds 62 reviewed priority city and town guides—two within each of the 31 districts. The exact district-scoped inventory is locked in the source checker, and every rendered page must remain reachable from the Karnataka hub and parent district while linking to its reviewed sibling. English and Kannada-intent keywords are generated from curated records rather than publishing every locality automatically.

## Andhra Pradesh district expansion

[Andhra Pradesh Phase 1](andhra-pradesh-phase-1.md) provides district-level GPS tracking guides for all 28 current districts, including Markapuram and Polavaram from the reorganisation effective 31 December 2025. Automatic checks lock the reviewed inventory and enforce official district sources, unique operational content, English and Telugu-intent keywords, canonical URLs, Service and FAQ schema, sitemap inclusion and links from the Andhra Pradesh state hub.

[Andhra Pradesh Phase 2](andhra-pradesh-phase-2.md) adds 56 reviewed priority city and town guides—two within each current district. The exact district-scoped inventory is locked in the source checker, and every rendered page must remain reachable from the state hub and parent district while linking to its reviewed sibling. English and Telugu-intent keywords are generated from curated records.

## Telangana district expansion

[Telangana Phase 1](telangana-phase-1.md) provides district-level GPS tracking guides for all 33 districts listed by the Government of Telangana. Automatic checks lock the reviewed inventory and enforce official district sources, unique operational content, English and Telugu-intent keywords, canonical URLs, Service and FAQ schema, sitemap inclusion and links from the Telangana state hub. Regional content groups are editorial labels, not claims of an extra administrative tier.

[Telangana Phase 2](telangana-phase-2.md) adds 66 curated priority city and town guides—two in every district. The exact district-scoped inventory is locked in the source checker, and each rendered page must link to the Telangana hub, its parent district and its paired town. English and Telugu-intent keywords are generated from these reviewed records.

[Kerala Phase 1](kerala-phase-1.md) provides district-level GPS tracking guides for all 14 Kerala districts. Automatic checks lock the district inventory and validate official sources, unique operational context, English and Malayalam-intent keywords, canonical URLs, structured data, sitemap inclusion and Kerala hub links.

[Kerala Phase 2](kerala-phase-2.md) adds 28 curated priority city and town guides—two in every district. The reviewed inventory is locked in the source checker, and each rendered page must link to the Kerala hub, its parent district and its paired location. English and Malayalam-intent keywords are generated from the reviewed records.

[Maharashtra Phase 1](maharashtra-phase-1.md) provides district-level GPS tracking guides for all 36 current districts. Automated checks validate the current renamed-district inventory, Marathi and English intent keywords, unique route context, canonical URLs, structured data, sitemap inclusion and Maharashtra hub links.

[Maharashtra Phase 2](maharashtra-phase-2.md) adds 72 curated priority city and town guides—two in every district. The exact district-scoped inventory is locked in the source checker, and each rendered page must link to the Maharashtra hub, its parent district and paired location. English and Marathi-intent keywords are generated from reviewed records.

[Gujarat Phase 1](gujarat-phase-1.md) provides district-level GPS tracking guides for all 34 current districts, including the newly formed Vav-Tharad district. Automated checks lock the current inventory and validate the official district source, Gujarati and English intent keywords, unique route context, canonical URLs, structured data, sitemap inclusion and Gujarat hub links.

[Gujarat Phase 2](gujarat-phase-2.md) adds 68 curated priority city and town guides—two in every district. The exact district mapping is checked automatically, and every rendered page must link to the Gujarat hub, its parent district and paired location. English and Gujarati-intent keywords are generated from the reviewed records.

[Rajasthan Phase 1](rajasthan-phase-1.md) provides district-level GPS tracking guides for all 41 current districts. Automated checks lock the reconstituted district inventory and validate the current government source, Hindi and English intent keywords, unique route context, canonical URLs, structured data, sitemap inclusion and Rajasthan hub links.

[Rajasthan Phase 2](rajasthan-phase-2.md) adds 82 curated priority city and town guides—two in every district. The exact district mapping is checked automatically, and every rendered page must link to the Rajasthan hub, its parent district and paired location. English and Hindi-intent keywords are generated from the reviewed records.

[Madhya Pradesh Phase 1](madhya-pradesh-phase-1.md) provides district-level GPS tracking guides for all 55 current districts, including Maihar, Mauganj and Pandhurna. Automated checks lock the current government inventory and validate Hindi and English intent keywords, unique route context, canonical URLs, structured data, sitemap inclusion and Madhya Pradesh hub links.

[Madhya Pradesh Phase 2](madhya-pradesh-phase-2.md) adds 110 curated priority city and town guides—two in every district. The reviewed selection is derived from the locked Phase 1 district inventory, and every rendered page must link to the Madhya Pradesh hub, its parent district and paired location. English and Hindi-intent keywords are generated automatically.

[Chhattisgarh Phase 1](chhattisgarh-phase-1.md) provides district-level GPS tracking guides for all 33 current districts. Automated checks lock the current government inventory and validate Hindi and English intent keywords, unique route context, canonical URLs, structured data, sitemap inclusion and Chhattisgarh hub links.

[Chhattisgarh Phase 2](chhattisgarh-phase-2.md) adds 66 curated priority city and town guides—two in every district. The reviewed selection is derived from the locked Phase 1 district inventory, and every rendered page must link to the Chhattisgarh hub, its parent district and paired location. English and Hindi-intent keywords are generated automatically.

## Daily northern city coverage ledger

Resume this ledger and inspect open PRs before choosing a batch. Publishing a guide does not establish Google indexing. Retain existing canonical URLs and do not create pages that merely swap locality names.

| Priority | Coverage | Next action |
| --- | --- | --- |
| Chandigarh | Existing authored guide at /gps-tracker/chandigarh | Preserve sector, Industrial Area and Manimajra sections; improve only where a substantive gap is found |
| Dera Bassi | 2026-10-25 batch: installation enquiry, dispatch review and Tricity pilot guidance; two additional shared visible/schema FAQs | Live verified 2026-10-25 via PR #70; monitor substantive gaps |
| Mohali | 2026-10-25 batch: staff pickup, service visits and route pilot guidance; two additional shared visible/schema FAQs | Live verified 2026-10-25 via PR #70; monitor substantive gaps |
| Punjab | Existing 104 city/town records plus district hubs | Zirakpur/Kharar live verified via PR #71; Kurali live verified via PR #74; continue substantive gaps |
| Himachal Pradesh | State hub plus dedicated Baddi and Solan guides (PR #76 live verified); Nalagarh/Parwanoo covered as substantive hub sections | Shimla city guide prepared in 2026-10-27 batch; Kangra district/Dharamshala guide prepared; next Punjab/Haryana gap review; district/locality coverage remains partial |
| Haryana | Existing district/city routes | Inventory gaps after priority Punjab/Himachal batches |
| Delhi | Existing district and area routes | Inventory remaining useful locality gaps; retain current canonicals |

### 2026-10-25 batch record

- Existing Dera Bassi URL: /gps-tracker/punjab/sahibzada-ajit-singh-nagar/dera-bassi.
- Existing Mohali URL: /gps-tracker/punjab/sahibzada-ajit-singh-nagar/mohali.
- Added separate authored operational sections, specific descriptions and Chandigarh navigation. No new routes or sitemap entries needed; existing city registry continues to generate both sitemap URLs.
- Geography checked against https://sasnagar.nic.in/administrative-setup/ and https://sasnagar.nic.in/subdivisions-blocks/. Office address supplied by owner; no new local branches or installation guarantees.
- Branch: seo/dera-bassi-mohali-20261025. Required validation: source SEO, lint, build, rendered SEO and existing CI regressions. Consult branch/PR checks for actual results; this record does not pre-claim success.
- No existing open PR covered this city-content batch. Do not merge unrelated panel or sales-journey PRs.

### 2026-10-25 Zirakpur and Kharar batch

- Existing URLs: /gps-tracker/punjab/sahibzada-ajit-singh-nagar/zirakpur and /gps-tracker/punjab/sahibzada-ajit-singh-nagar/kharar. No alternate routes or extra sitemap entries.
- Zirakpur: delivery legs versus through trips, correct stop entrances, shared-driver handovers and two additional FAQs.
- Kharar: repeat service rounds, pickup route changes, return-leg reporting and two additional FAQs.
- Unique descriptions feed page and social metadata; existing component renders the new checklists and shares FAQs with JSON-LD. Existing district, sibling and Chandigarh navigation retained.
- Geographic inventory verified against https://sasnagar.nic.in/public-utility-category/municipality/ (Kharar and Zirakpur listed by the district administration). Operational examples are planning guidance, not local service guarantees.
- Branch: seo/zirakpur-kharar-20261025. Check PR/CI and live deployment before marking this batch published.
- Prior PR #70 verified live with HTTP 200, one H1, self canonical, five matching visible/schema FAQs per page, successful Vercel and main CI 40158459254, IndexNow 40158619794. Google indexing remains unverified.

### 2026-10-25 Kurali batch and Himachal inventory

- Kurali keeps /gps-tracker/punjab/sahibzada-ajit-singh-nagar/kurali. Added collection-round planning, repeated depot visits, full-day pilot checks, tailored description and two additional visible/schema FAQs through the existing shared component.
- Kurali municipality verified at https://sasnagar.nic.in/public-utility-category/municipality/ (district administration). No installation guarantee or new branch claim.
- Branch: seo/kurali-guide-20261025. Required SEO source, lint, regression, build and rendered checks run in CI; verify checks and live deployment before treating this batch as published.
- Prior PR #71 verified live: Zirakpur and Kharar both HTTP 200, self canonical, one H1, five matching visible/schema FAQs and Chandigarh link. Main CI 40166272982 and IndexNow 40166417164 successful.
- Himachal inventory: current repository tree contains app/gps-tracker/himachal-pradesh/page.tsx; live sitemap has /gps-tracker/himachal-pradesh and no URLs containing baddi, solan, shimla or kangra. The existing state guide has useful BBN, Solan/Shimla, Kangra and Mandi/Kullu sections and 12 district notes. These notes are not dedicated district/city pages.
- Next focused batch: research Baddi/Solan geography and existing dynamic-route registries before adding a substantial guide, source checks, sitemap entry and state-hub link. Do not claim full Himachal locality coverage from the state guide.

### 2026-10-25 Baddi and Solan expansion

- New dedicated guides: /gps-tracker/himachal-pradesh/baddi and /gps-tracker/himachal-pradesh/solan. Solan page focuses on town operations rather than claiming district-wide local branches.
- Four distinct workflows and three shared visible/schema FAQs per guide; self-canonical and social metadata, WebPage, Service and Breadcrumb schema.
- Both URLs added to sitemap and linked from Himachal state hub and each other. No alternate Baddi/Solan routes were found in existing city registries.
- Geography sources: https://hpsolan.nic.in/baddi-barotiwala-nalagarh-development-authority/ and https://hpsolan.nic.in/about-district/. No unverified coverage, pricing, cargo-sensor or continuous-reporting guarantees.
- Branch seo/baddi-solan-guides-20261025; consult PR checks/deployment before marking live. Required existing CI covers source SEO, lint, regressions, build, browser checks and the rendered sitemap/link audit.
- Prior Kurali PR #74 verified live with five matching FAQs, HTTP 200, self canonical, one H1, successful main CI 40179504360 and IndexNow 40179695525.
- Next: review Nalagarh/Parwanoo for distinct useful guides and then Shimla; retain district inventory backlog rather than claiming all Himachal localities complete.

### 2026-10-26 Nalagarh / Parwanoo hub improvements

- Kept existing canonical /gps-tracker/himachal-pradesh and its sitemap entry. Added #nalagarh and #parwanoo navigation anchors, not alternate indexable city URLs. Dedicated pages are deferred to avoid overlapping Baddi/Solan intent without sufficient distinct content.
- Nalagarh: multi-premise collections, repeat visits, skipped stops, return-load reconciliation and report acceptance trial. Parwanoo: receiving point, delivery acknowledgement, onward leg and stale-update follow-up.
- Added two FAQs from the same visible/schema source; updated shared description, retained title, self canonical, social metadata, one H1 and State Service schema. Linked each section to its relevant existing Baddi/Solan guide and installation checklist.
- Sources verified 2026-10-26: https://hpsolan.nic.in/public-utility-category/municipality/ ; https://hpsolan.nic.in/baddi-barotiwala-nalagarh-development-authority/ ; https://hpsamb.org/apmc/solan/About . These support geography only; operating checklists are planning advice, not coverage or feature guarantees.
- Prior PR #76: main SEO/build run 40195946158 and IndexNow run 40196306623 succeeded. Baddi/Solan live checks were HTTP 200, self canonical, one H1, three matching FAQs and sitemap/hub links. Submission is not Google indexing evidence.
- Branch seo/nalagarh-parwanoo-hub-20261026. Require source SEO, lint, regression, build, browser and rendered checks plus post-deployment verification. Consult PR status before marking this batch published.
- Next: assess a distinct Shimla guide, then Kangra/Dharamshala; keep Punjab, Haryana and Delhi gap review in backlog. Do not count hub notes as complete district or locality coverage.

### 2026-10-27 Shimla city guide

- New route /gps-tracker/himachal-pradesh/shimla after repository registry and live sitemap inventory found no existing Shimla URL. Scope is city pickups and service visits, not district-wide installation coverage.
- Authored guidance distinguishes vehicle parking/meeting points from final destinations, road-access checks from map routes, passenger boarding from geofence events, and service completion from parked time. Four FAQs share the visible and JSON-LD source.
- Self canonical, title/description and social metadata, WebPage/City Service/Breadcrumb/FAQ schema; Himachal hub inbound link and Solan/Chandigarh/product/software navigation; sitemap entry without invented lastmod.
- Official sources checked 2026-10-27: https://hpshimla.nic.in/history/ and https://hpshimla.nic.in/service/permit/ . No permit eligibility, fees, specific allowed roads, installation guarantees or device performance promised.
- Prior PR #78 main CI 40264701576 and IndexNow 40265101785 succeeded. Himachal live verification on 2026-10-26: HTTP 200, one H1, self canonical, six matching visible/schema FAQs and both local section anchors. IndexNow success is not Google indexing evidence.
- Branch seo/shimla-city-guide-20261027. Require existing source SEO, lint, regression, production build, rendered SEO and browser CI before merge; verify live page, hub and sitemap after deployment. Read PR/deployment state before treating this entry as published.
- Next: assess Kangra/Dharamshala content separation and existing routes, then return to Punjab/Haryana/Delhi locality gaps. Retain Nalagarh/Parwanoo as state-hub sections until separate pages have distinct value.

### 2026-10-27 Kangra district and Dharamshala transfers

- Added /gps-tracker/himachal-pradesh/kangra as a district guide; Dharamshala transfer content is anchored at #dharamshala on this canonical. No separate Dharamshala/airport URL or spelling alias. Registry and live sitemap inventory found neither location already published as a dedicated route.
- Distinct district planning: town versus district destinations, vehicle reassignment by leg, service-round reconciliation and representative pilot. Dharamshala/Gaggal section separates flight status, vehicle waiting, passenger readiness and reassignment. Four shared visible/schema FAQs.
- AdministrativeArea Service schema, WebPage, Breadcrumb, FAQ, self canonical/social metadata, state hub navigation and sitemap entry. No new office, installation guarantee, schedule, distance, price or feature claim.
- Official geography sources checked 2026-10-27: https://hpkangra.nic.in/about-district/ and https://hpkangra.nic.in/how-to-reach/ . Travel page is used only for stable destination geography, not its dated transport timetables.
- Prior Shimla PR #81 is published and live verified; main CI 40443715878 and IndexNow 40444166464 succeeded. Google indexing/ranking remains unverified.
- Branch seo/kangra-dharamshala-20261027. Require full existing source SEO, lint, regression, build, rendered and browser CI, followed by live canonical/H1/FAQ/links/sitemap checks. Consult PR/deployment state before marking this batch published.
- Next: return to priority Punjab/Haryana coverage gaps, starting with existing Panchkula/Kalka/Pinjore guides; preserve URLs and improve distinct local needs. Then review Mandi/Kullu. District guide does not mean every Kangra town/locality is fully covered.

### 2026-10-27 Panchkula, Kalka and Pinjore refresh

- Retained /gps-tracker/haryana/panchkula for Panchkula (district canonical), /gps-tracker/haryana/panchkula/kalka and /gps-tracker/haryana/panchkula/pinjore. The duplicate city/district path is excluded by the existing route policy. Registry continues generating the sitemap; no alternate URLs or extra entries.
- Added optional authored guide data only to these three cities and optional rendering in the shared Haryana city/district components. Three distinct workflow cards and two additional visible/schema FAQs each; targeted titles/descriptions and social previews, existing canonicals/H1/breadcrumbs retained.
- Panchkula: appointments and shared team vehicles. Kalka: onward legs, transfer handovers and return assignments. Pinjore: local delivery versus through traffic, receiving entrances and repeat visits. Added Chandigarh/Himachal navigation while retaining district and sibling links.
- Location inventory source verified 2026-10-27: https://panchkula.nic.in/administrative-setup/ . No new branches, fixed installation coverage, road restrictions, prices or guaranteed device capabilities claimed.
- Prior Kangra PR #82 live verified; main CI 40497835963 and IndexNow 40498459069 successful. Publication/submission does not establish Google indexing.
- Branch seo/panchkula-kalka-pinjore-20261027. Require existing source SEO, lint, regression, production build, rendered SEO and browser checks before merge; live check all three URLs and five FAQ/schema pairs after deployment. Read PR/deployment status before marking published.
- Next: Mandi/Kullu distinct-content assessment, then priority Punjab/Haryana/Delhi gaps. Existing authored Tricity guides remain covered; do not repeat their batches.


### 2026-10-28 Mandi / Kullu hub planning sections

- [x] Inspected main 48f5c28, open PRs, existing Himachal routes and prior progress. No unfinished city-SEO batch; unrelated panel PRs remain untouched.
- [x] Keep /gps-tracker/himachal-pradesh canonical and sitemap entry. Mandi and Kullu are authored hub sections at #mandi and #kullu, not separate city URLs or full district coverage. Existing #mandi-kullu and district anchors remain intact.
- [x] Mandi: local versus onward consignments, vehicle-to-vehicle consolidation, partial deliveries and return reconciliation. Kullu/Manali: precise destination, property access, passenger waits and dated multi-day vehicle assignments. Four operational steps per section, related guide links and two shared visible/schema FAQs.
- [x] Metadata description updated; title, canonical, one H1, State Service schema, social metadata and sitemap policy preserved. Section navigation uses the existing localPlans renderer.
- [x] Geography sources verified 2026-10-28: https://hpmandi.nic.in/about-district/ and https://hpkullu.nic.in/about-district/ . No distance, road-opening status, local branch, installation coverage or device capability guaranteed.
- [x] Previous Panchkula/Kalka/Pinjore PR #83 published; main CI 40538724236 passed and IndexNow 40540734277 accepted 2035 URLs. Live audit found no blockers in 14 priority pages and 256 link destinations. Submission is not Google indexing evidence.
- [x] Published via PR #87; main CI 40622900400 and IndexNow 40623487184 passed. Live canonical, sections and eight FAQs verified. Branch seo/mandi-kullu-hub-20261028: require source SEO, lint, regression, build, browser and rendered audits before merge; verify production description, both anchors, eight visible/schema FAQs and sitemap after deployment. Read PR/deployment status before treating this entry as published.
- [ ] Next: improve existing Patiala and Rajpura guides after checking exact canonical coverage; then return to Haryana/Delhi gaps. Keep detailed locality expansion separate from district-complete claims.


### 2026-10-29 Patiala / Rajpura refresh

- [x] Main 0d6c753 inspected with open PRs, route policy and live sitemap; no unfinished routine city-SEO batch. Unrelated PRs remain untouched.
- [x] Preserve Patiala district canonical /gps-tracker/punjab/patiala and Rajpura /gps-tracker/punjab/patiala/rajpura. No alternate Patiala city URL or sitemap entry.
- [x] Patiala: exact appointment sites, urgent job reassignment, unfinished visits and shift reconciliation. Rajpura: gate versus loading readiness, consignment vehicle changes, part deliveries and returns. Three substantive cards and two shared visible/schema FAQs each.
- [x] Updated descriptions, retained unique existing titles, canonicals, headings and navigation; district-to-Rajpura link and correct district source. Geography verified 2026-10-29: https://patiala.nic.in/tehsil/ . No new local office, installation coverage, prices or guaranteed features claimed.
- [x] Published via PR #89; main CI 40810720471 and IndexNow 40811235535 passed. Both live URLs verified with five matching FAQs. Branch seo/patiala-rajpura-20261029: full source SEO, lint, regression, build, rendered/browser checks required before merge; live-check both canonical URLs, five FAQ pairs, descriptions and sitemap. PR/deployment record is authoritative until confirmed in a later ledger update.
- [ ] Next: assess existing Ambala and Ambala Cantt guides with exact route/canonical mapping; then Delhi district/locality gaps. Retain remaining Punjab towns in backlog; this batch does not complete every Patiala locality.


### 2026-10-30 Ambala City / Ambala Cantt refresh

- [x] Inspected main 357b257, open PRs, route registry and live sitemap; no unfinished routine SEO batch. Unrelated PRs remain untouched.
- [x] Preserve /gps-tracker/haryana/ambala/ambala-city and /gps-tracker/haryana/ambala/ambala-cantt, separate from the existing Ambala district hub. No alternate spelling route or added sitemap entries.
- [x] Ambala City: precise city/Cantt delivery instructions, return-collection references, depot reload versus customer waiting. Ambala Cantt: exact pickup point, train status versus vehicle position, passenger readiness and reassignment of delayed pickups. Three distinct planning cards and two additional visible/schema FAQs each.
- [x] Preserve existing titles, canonicals, H1, district/sibling navigation and sitemap generation; update descriptions/social/schema through optional guide data. Correct geography sources for both new guides; previous Panchkula/Kalka/Pinjore sources retained.
- [x] Sources verified 2026-10-30: https://ambala.gov.in/about-district/ and https://ambala.gov.in/how-to-reach/ . Use only location/railway context, not dated timetables, distances, contact listings or route access rules. No local branches, installation coverage, prices or device guarantees invented.
- [x] Published via PR #90; main CI 40995027718 and IndexNow 40995508970 passed. Both live pages verified with five matching FAQs. Branch seo/ambala-city-cantt-20261030: require full SEO, lint, regression, production build, rendered and browser CI before merge. Verify live descriptions, five FAQ pairs each, source links, canonicals, H1 and sitemap after deployment; PR/deployment record confirms publication.
- [ ] Next: Delhi district/locality gap review, starting with existing New Delhi and Connaught Place mapping; preserve canonical policy and add only substantive distinct content. Remaining Ambala towns and Punjab/Himachal gaps stay in backlog.


### 2026-10-31 New Delhi / Connaught Place refresh

- [x] Inspected main 450c067, open PRs, route registry, live sitemap and previous progress. No unfinished routine city-SEO batch; unrelated PRs remain untouched.
- [x] Preserve /gps-tracker/delhi/new-delhi district canonical and /gps-tracker/delhi/new-delhi/connaught-place locality canonical. No New Delhi city duplicate or CP alias; sitemap entries unchanged.
- [x] New Delhi: exact receiving premises, dated team/vehicle assignments and appointment closure versus onward travel. Connaught Place: block/circle/entrance, parked vehicle versus last-foot delivery, several customers served from one stop. Three distinct cards and two additional shared visible/schema FAQs each.
- [x] Updated descriptions and WebPage schema; retained existing titles, canonicals, H1 and geographic Service scope. Added mutual planning links and commercial tracking link; existing parent/sibling navigation retained.
- [x] Geography sources checked 2026-10-31: https://dmnewdelhi.delhi.gov.in/history/ and https://www.ndmc.gov.in/departments/civil_i_cp_div_enquiry.aspx . No current parking, route restrictions, official contact details, local branch or installation coverage claims added.
- [x] Published via PR #91; main CI 41164250263 and IndexNow 41164586020 succeeded. Both pages live verified with five matching FAQs. Branch seo/new-delhi-connaught-place-20261031: require full source SEO, lint, regression, build, rendered and browser checks before merge; live-check both URLs, five FAQ pairs, descriptions, sources and sitemap after deployment. PR/deployment evidence confirms completion until next ledger update.
- [ ] Next: return to Punjab, assess existing Ludhiana and Khanna canonical guides for useful local improvements. Delhi Cantt/Chanakyapuri and remaining Haryana/Himachal gaps remain in backlog; this batch does not complete all Delhi localities.


### 2026-10-31 Ludhiana / Khanna refresh

- [x] Inspected main cc41ea1, open PRs, registries, sitemap and prior progress. No unfinished routine SEO batch; unrelated PRs unchanged.
- [x] Preserve /gps-tracker/punjab/ludhiana district canonical and /gps-tracker/punjab/ludhiana/khanna town canonical. No city/district duplicate or additional sitemap URLs.
- [x] Ludhiana: manufacturing batches, job-work handovers and returnable packaging. Khanna: market-load destinations, weighing versus queue/unloading events and empty return assignments. Three distinct cards and two additional shared visible/schema FAQs each.
- [x] Descriptions and WebPage schema updated; existing titles, H1, canonical, Service scope and navigation retained. Existing Punjab authored-city WebPage descriptions now match their metadata. District checklist also retains Patiala content/source and Rajpura link.
- [x] Official sources checked 2026-10-31: https://mcludhiana.gov.in/ (hosiery/cycle-parts context), https://ludhiana.nic.in/administration/tehsil/ (district mapping), https://ludhiana.nic.in/about-district/district-at-a-glance/ (Khanna market committee). No current market schedules, parking rules, local offices, installation coverage, prices or device guarantees asserted.
- [x] Published via PR #92; main CI 41177626980 and IndexNow 41177917215 succeeded. Both pages live verified with five matching FAQs; Patiala regression passed. Branch seo/ludhiana-khanna-20261031: require full source SEO, lint, regression, production build, rendered SEO and browser checks before merge; verify live metadata, canonical, H1, five FAQ pairs, sources and sitemap. Consult PR/deployment evidence before marking published.
- [ ] Next: assess existing Karnal district and Gharaunda town guides; then remaining Delhi Cantt/Chanakyapuri and Himachal gaps. District guide improvements do not mean every locality is complete.


### 2026-10-31 Karnal / Gharaunda refresh

- [x] Inspected main 2378505, open PRs, existing route inventory, live sitemap and prior ledger. No unfinished routine SEO batch; unrelated PRs remain untouched.
- [x] Keep /gps-tracker/haryana/karnal district canonical and /gps-tracker/haryana/karnal/gharaunda town canonical. No alternate Karnal city path, spelling alias or new sitemap entry.
- [x] Karnal: rural service access points, service van versus customer equipment and workshop follow-up legs. Gharaunda: nursery/vegetable lot references, tray counts and condition records, receiving windows when resequencing stops. Three distinct cards and two shared visible/schema FAQs per page.
- [x] Reuse optional Haryana guide metadata/rendering; retain titles, H1, canonicals, Service scope and parent/sibling/service navigation. District source now follows its guide while retaining the Panchkula fallback.
- [x] Official geography verified 2026-10-31: https://karnal.gov.in/about-district/ and https://ulbharyana.gov.in/Gharaunda/772 . Use stable town/agriculture/horticulture context only; no distances, contact listings, current access rules, institutional affiliation, branch, fitting coverage, prices or sensor guarantees claimed.
- [x] Published via PR #93; main CI 41178762278 and IndexNow 41179157945 succeeded. Both URLs and Panchkula regression live verified. Branch seo/karnal-gharaunda-20261031: require full source SEO, lint, regression, production build, rendered SEO and browser checks before merge. Verify both live pages, five FAQ pairs, sources, metadata, links and sitemap; confirm Panchkula regression. Read PR/deployment evidence before marking published.
- [ ] Next: review existing Delhi Cantt and Chanakyapuri guides for distinct locality needs, then return to remaining Himachal coverage. Current batches do not complete all district towns/localities.


### 2026-11-01 Delhi Cantt / Chanakyapuri refresh

- [x] Inspected main dd978ef, open PRs, route registry, sitemap and prior progress. No unfinished routine SEO batch; unrelated PRs untouched.
- [x] Preserve /gps-tracker/delhi/new-delhi/delhi-cantt and /gps-tracker/delhi/new-delhi/chanakyapuri. No spelling aliases, district remapping or new sitemap entries.
- [x] Delhi Cantt: station versus premises destinations, host-confirmed meeting arrangements and waiting/return bookings. Chanakyapuri: venue/entrance versus staging, versioned multi-venue itineraries and coordinator handover. Three distinct cards and two shared visible/schema FAQs each.
- [x] Existing optional guide renderer supplies descriptions, WebPage schema, visible headings, source references and related navigation; existing titles, canonical, H1, Service geography and parent/sibling links retained.
- [x] Geography sources verified 2026-11-01: https://dmnewdelhi.delhi.gov.in/subdivision-blocks/ and https://www.ndmc.gov.in/Departments/civil_control.aspx . Use stable locality context only, not old contact lists, access rules, schedules or distances. No local branch, institutional affiliation or fitting guarantee claimed.
- [x] Published via PR #94; main CI 41266556290 and IndexNow 41266843176 succeeded. Both live pages verified with five matching FAQs. Branch seo/delhi-cantt-chanakyapuri-20261101: require full SEO, lint, regression, build and browser checks; verify live metadata, five FAQs/schema, headings, sources, navigation and sitemap before recording publication. PR/deployment record provides completion evidence.
- [ ] Next: assess existing Himachal hub coverage for Una/Hamirpur and add substantive local planning where justified; retain single canonical policy. Delhi locality coverage remains partial.


### 2026-11-01 Una / Hamirpur hub improvements

- [x] Inspected main 8d67b87, open PRs, current routes, sitemap and prior ledger. No unfinished routine SEO batch; unrelated PRs remain untouched.
- [x] Extend existing /gps-tracker/himachal-pradesh with #una and #hamirpur sections; preserve existing #district-una and #district-hamirpur notes. No alternate city pages or new sitemap URLs.
- [x] Una: purchase-order references, loading cut-offs, deferred supplier stops and Punjab-connected consignments. Hamirpur: dated multi-town service circuits, repeat visits, urgent rescheduling and job-outcome reconciliation. Four steps each, official sources and relevant internal links.
- [x] Update shared metadata description and add two matching visible/schema FAQs (ten total). Preserve title, one H1, self-canonical, State Service schema and existing sections/navigation.
- [x] Geography verified 2026-11-01: https://hpuna.nic.in/about-district/ and https://hphamirpur.nic.in/administrative-setup/ . Only stable district/town/industrial context used; no new branch, installation coverage, schedules, current access rules or device guarantees.
- [x] Published via PR #95; main CI 41286569229 and IndexNow 41286845653 succeeded. Both new hub sections live verified with ten matching FAQs. Branch seo/una-hamirpur-hub-20261101: require source SEO, lint, regression, build, rendered and browser checks before merge; verify live description, new anchors, ten matching FAQs, sources, navigation and sitemap. PR/deployment evidence records actual publication.
- [ ] Next: assess Bilaspur and Sirmaur/Nahan existing Himachal coverage for distinct useful content; then return to Punjab/Haryana gaps. Hub sections do not establish full district/locality coverage.


### 2026-11-01 Bilaspur / Sirmaur–Nahan hub improvements

- [x] Inspected main 91e0826, open PRs, current routes, live sitemap and prior ledger. No unfinished routine SEO batch; unrelated PRs remain untouched.
- [x] Retain /gps-tracker/himachal-pradesh as the canonical with new #bilaspur and #sirmaur-nahan sections. Existing #district-bilaspur and #district-sirmaur notes retained. No duplicate city pages, alternate spelling routes or extra sitemap entries.
- [x] Bilaspur: delivery zones versus administrative boundaries, split rounds, dated order reassignments and undelivered returns. Sirmaur/Nahan: depot-to-field equipment manifests, detached-item handovers, later collections and vehicle-versus-equipment tracking scope. Four distinct steps each, official source and relevant internal link.
- [x] Add two shared visible/schema FAQs (twelve total); update the shared description to cover the growing state guide without rotating town names. Preserve title, H1, self-canonical, social metadata, State Service schema and existing navigation.
- [x] Geography verified 2026-11-01: https://hpbilaspur.nic.in/sub-division/ and https://hpsirmaur.nic.in/administrative-setup/ . Stable subdivision and headquarters context only; workflows are conditional planning examples, not claims of local branches, customer deployments, installation availability or device guarantees.
- [x] Published via PR #96; main CI 41292252362 and IndexNow 41292685842 succeeded. Live checks passed for both new sections and twelve matching FAQs. Branch seo/bilaspur-sirmaur-hub-20261101: require source SEO, lint, regressions, production build, rendered and browser checks before merge; verify live metadata, both new anchors, twelve matching FAQs, source/internal links, previous sections and sitemap. PR/deployment evidence records actual publication.
- [ ] Next: assess existing Punjab Jalandhar and Phagwara guides for distinct operational gaps, then remaining Haryana coverage. Chamba, Kinnaur and Lahaul–Spiti retain short district notes and need separate assessment; current hub improvements do not complete all towns/localities.


### 2026-11-01 Jalandhar / Phagwara refresh

- [x] Inspected main 252862f, open PRs, current registries, live sitemap and prior progress. No unfinished routine SEO batch; unrelated PRs untouched.
- [x] Preserve /gps-tracker/punjab/jalandhar district canonical and /gps-tracker/punjab/kapurthala/phagwara town canonical. No duplicate Jalandhar city route or Phagwara district remapping; sitemap entries unchanged.
- [x] Jalandhar: sports-goods sale versus sample movements, split orders and carrier acceptance versus final delivery. Phagwara: precise receiving premises, urgent replacement scheduling and exchanged-parts return references. Three distinct planning cards and two shared visible/schema FAQs each.
- [x] Update descriptions and WebPage schema through existing guide rendering; retain titles, H1, canonical, Service scope and parent/sibling navigation. Add Jalandhar-to-Phagwara planning link and location-specific official sources while preserving Ludhiana/Patiala guides.
- [x] Sources verified 2026-11-01: https://jalandhar.nic.in/sportshub/ and https://kapurthala.gov.in/about-district/ ; district mapping cross-checked at https://kapurthala.gov.in/tehsil/ . Stable sports-goods/spare-parts context only; no dated industrial statistics, current factory claims, installation guarantees, device specifications or prices added.
- [x] Published via PR #97; main CI 41293757845 and IndexNow 41294112492 succeeded. Both live pages and Ludhiana/Patiala regressions passed. Branch seo/jalandhar-phagwara-20261101: require source SEO, lint, regressions, build, rendered SEO and browser CI before merge. Verify both live pages, five matching FAQ pairs, exact metadata, sources, navigation and sitemap; regression-check Ludhiana and Patiala. PR/deployment evidence records publication.
- [ ] Next: assess existing Haryana Panipat and Samalkha guides, then remaining Delhi locality gaps. Punjab district/town coverage remains partial; current guides do not establish every locality or installation availability.


### 2026-11-02 Panipat / Samalkha refresh

- [x] Inspected main 73228d0, open PRs, route registries, live sitemap and previous progress. No unfinished routine SEO batch; unrelated PRs untouched.
- [x] Preserve /gps-tracker/haryana/panipat and /gps-tracker/haryana/panipat/samalkha. No alternate city routes or added sitemap entries.
- [x] Panipat: textile roll/bale identity, loading versus delivery sequence and packaging exceptions. Samalkha: foundry release readiness, loading appointments and rejected-casting returns. Three distinct cards and two additional shared visible/schema FAQs each.
- [x] Reuse Haryana guide rendering for descriptions, social metadata, headings, source links and WebPage/FAQ schema; retain titles, H1, canonical, Service geography and parent/sibling/service navigation.
- [x] Geography/industry verified 2026-11-02 at https://panipat.gov.in/industries/ and https://panipat.gov.in/about-district/ . Use stable textile/foundry context only; no industrial rankings, current factory counts, branch, installation availability, device or price guarantees added.
- [x] Published via PR #98; main CI 41379541001 and IndexNow 41379921736 succeeded. Both pages and Karnal/Panchkula regressions live verified. Branch seo/panipat-samalkha-20261102: require full source SEO, lint, regressions, production build, rendered and browser CI before merge. Verify both live URLs, five matching FAQs each, metadata, sources, internal links and sitemap; regression-check Karnal/Panchkula. PR/deployment evidence records publication.
- [ ] Next: assess existing Delhi Karol Bagh and Paharganj locality guides, preserving their current district mapping and canonical URLs. Remaining Punjab/Himachal/Haryana towns stay in backlog; this batch does not establish complete locality coverage.


### 2026-11-02 Karol Bagh / Paharganj refresh

- [x] Inspected main 595c27a, open PRs, existing route inventory, live sitemap and ledger; no unfinished routine SEO batch. Unrelated PRs untouched.
- [x] Preserve /gps-tracker/delhi/central/karol-bagh and /gps-tracker/delhi/central/paharganj. No district remapping, alternate URLs or added sitemap entries.
- [x] Karol Bagh: exact shop references, individual collection readiness and consolidated dispatch reconciliation. Paharganj: station versus Main Bazaar/accommodation meeting points, passenger/luggage handovers and revised bookings. Three cards and two shared visible/schema FAQs each.
- [x] Existing guide renderer supplies unique descriptions, visible headings, source links, mutual navigation and matching WebPage/FAQ schema. Retain titles, H1, canonical, Service scope and parent/sibling links.
- [x] Stable local references verified 2026-11-02 at https://delhitourism.gov.in/shopping/karol_bagh.html and https://delhitourism.gov.in/shopping/paharganj.html . No current opening hours, parking rules, travel times, branch, installation or device guarantees added.
- [x] Published via PR #99; main CI 41386826181 and IndexNow 41387331054 succeeded. Both pages and Connaught Place regression live verified. Branch seo/karol-bagh-paharganj-20261102: require full source SEO, lint, regressions, production build, rendered SEO and browser checks before merge. Verify live metadata, five matching FAQs per page, cards, sources, mutual links and sitemap; regression-check Connaught Place. Consult PR/deployment evidence before marking published.
- [ ] Next: assess existing Himachal Chamba coverage for a substantive district workflow; Kinnaur and Lahaul–Spiti remain in backlog. Delhi and northern locality coverage remains partial.


### 2026-11-02 Chamba hub improvement

- [x] Inspected main 3512126, open PRs, route inventory, live sitemap and previous ledger. No unfinished routine SEO batch; unrelated PRs untouched.
- [x] Extend existing /gps-tracker/himachal-pradesh with #chamba planning section; retain #district-chamba and the canonical/sitemap URL. No alternate district or town pages.
- [x] Added four detailed steps covering distinct Chamba/Dalhousie/Bharmour destinations, dated check-in windows, revised or deferred stages and recovered-record event times. Added two shared visible/schema FAQs (fourteen total), source link and Kangra guide navigation.
- [x] Preserve appropriate state title/description, social metadata, one H1, canonical, State Service schema and prior sections. Existing local-plan renderer provides visible heading and anchor navigation.
- [x] Stable subdivision geography verified 2026-11-02 at https://hpchamba.nic.in/tehsil/ . No dated boundary text, current road-opening claims, travel times, network coverage, local branch or device-recovery guarantee added.
- [x] Published via PR #100; main CI 41389526545 and IndexNow 41390077872 succeeded. Chamba section live verified with fourteen matching FAQs. Branch seo/chamba-hub-20261102: require source SEO, lint, regressions, production build, rendered SEO and browser checks before merge. Verify live section, fourteen matching FAQs, metadata, source/internal links, existing anchors and sitemap. PR/deployment evidence records publication.
- [ ] Next: assess Kinnaur and Lahaul–Spiti existing district notes for useful distinct planning content; broader Punjab/Haryana/Delhi town backlog remains. Hub sections do not establish complete district/locality coverage or installation availability.


### 2026-11-03 Kinnaur / Lahaul–Spiti hub improvements

- [x] Inspected main 490cf67, open PRs, route inventory, sitemap and previous ledger. No unfinished routine SEO batch; unrelated PRs untouched.
- [x] Extend /gps-tracker/himachal-pradesh with #kinnaur and #lahaul-spiti; retain #district-kinnaur and #district-lahaul-spiti. No alternate district/town routes or extra sitemap entries.
- [x] Kinnaur: receiving-site order references, partial acceptance, replenishment balances and stock-versus-journey reconciliation. Lahaul–Spiti: explicit vehicle bases, return reservations, coordinator handover and readiness for the next assignment. Four distinct steps per section with official sources and relevant internal links.
- [x] Add two shared visible/schema FAQs (sixteen total); preserve appropriate title/description, canonical, social metadata, one H1, State Service schema, existing sections and navigation.
- [x] Geography verified 2026-11-03 at https://hpkinnaur.nic.in/administrative-setup/ and https://hplahaulspiti.nic.in/administrative-setup/ . Use named subdivisions only; no administrative counts, current road availability, travel times, local branches, installation coverage or device guarantees claimed.
- [x] Published via PR #101; main CI 41572056246 and IndexNow 41572527484 succeeded; both sections and sixteen FAQ pairs live verified. Branch seo/kinnaur-lahaul-spiti-20261103: require full source SEO, lint, regressions, production build, rendered SEO and browser checks before merge. Verify live sections, sixteen matching FAQs, metadata, sources, internal links, previous anchors and sitemap. PR/deployment evidence records publication.
- [ ] Next: assess existing Punjab Amritsar and Ajnala guides for distinct useful gaps; verify current routes before editing. Himachal district planning now extends beyond short notes, but town/locality coverage and installation availability are not established for every place.


### 2026-11-04 Amritsar / Ajnala refresh

- [x] Inspected main 4dae52a, open PRs, route registries, sitemap and prior ledger; no unfinished routine SEO batch. Unrelated PRs untouched.
- [x] Preserve /gps-tracker/punjab/amritsar and /gps-tracker/punjab/amritsar/ajnala; no alternate Amritsar city route or extra sitemap entries.
- [x] Amritsar: visitor destination versus meeting point, group vehicle assignment and independent return pickups. Ajnala: town versus subdivision addresses, appointment readiness and deferred job follow-up. Three distinct cards and two additional shared visible/schema FAQs per page.
- [x] Reuse guide rendering for unique descriptions, page/social metadata, WebPage/FAQ schema, visible headings and source links; retain titles, H1, canonical, Service scope, parent/sibling navigation and add Amritsar-to-Ajnala planning link.
- [x] Geography verified 2026-11-04: https://amritsar.nic.in/tourist-places/ and https://amritsar.nic.in/sub-divisions/ . Stable destination/subdivision facts only; no current access rules, travel times, branch, installation coverage, device specifications or price guarantees added.
- [x] Published via PR #105; main CI 41767187001 and IndexNow 41767750346 succeeded. Both pages and Jalandhar/Phagwara regressions live verified. Branch seo/amritsar-ajnala-20261104: require full source SEO, lint, regression, production build, rendered SEO and browser CI before merge. Verify live metadata, five matching FAQ pairs per page, cards, sources, links and sitemap; regression-check Jalandhar/Phagwara. PR/deployment evidence records publication.
- [ ] Next: assess existing Haryana Hisar and Hansi guides for useful distinct gaps, verifying current district mapping first. Northern town/locality coverage remains partial.


### 2026-11-05 Hisar / Hansi refresh

- [x] Inspected main 9afc66f, open PRs, existing routes, sitemap and previous ledger; no unfinished routine SEO batch. Unrelated PRs untouched.
- [x] Preserve /gps-tracker/haryana/hisar and /gps-tracker/haryana/hansi. Hansi is already a separate district in the registry; no alternate town path, remapping or sitemap additions.
- [x] Hisar: responsible dispatch desk, competing vehicle requests and shift handovers. Hansi: exact district destinations, older Hisar-labelled customer records and historical address-version reconciliation. Three distinct cards and two additional shared visible/schema FAQs per page.
- [x] Reuse Haryana guide metadata and rendering for descriptions, headings, WebPage/FAQ schema and official sources; retain titles, H1, canonicals, district Service scope and existing navigation. Add mutual Hisar/Hansi links.
- [x] Geography verified 2026-11-05 at https://commhsr.haryana.gov.in/about-division/ and https://hansi.haryana.gov.in/administrative-setup/ ; separate-district status corroborated by https://hansi.haryana.gov.in/about-district/ . No officeholders, travel times, local branches, installation availability or device guarantees added.
- [x] Published via PR #107; main CI 41958973172 and IndexNow 41959509147 succeeded. Both district URLs and Panipat/Karnal regressions verified live. Branch seo/hisar-hansi-20261105: require full source SEO, lint, regressions, build, rendered SEO and browser CI before merge. Verify both live pages, five matching FAQs each, metadata, source/mutual links and sitemap; regression-check Panipat and Karnal. PR/deployment evidence records publication.
- [ ] Next: assess existing Delhi Dwarka and Najafgarh guides for useful distinct gaps, verifying current route mapping first. Northern town/locality coverage remains partial.

### 2026-11-06 Dwarka / Najafgarh, Delhi

- [x] Checked main 6f174ac, open PRs, area registry and sitemap. Product/contact/school-bus PR #108 is a separate review-only batch. Keep both existing South West URLs; Gujarat's Dwarka guide is a different destination.
- [x] Dwarka: sector and society gate, multiple passenger bookings at one stop, changed return gate. Najafgarh: village and premises, van stop versus work site, unfinished jobs on depot return.
- [x] Add specific descriptions, three visible planning sections, two extra visible/schema FAQs each and links between both guides. Keep the existing titles, H1, district links, canonicals and sitemap entries.
- [x] Official geography: https://revenue.delhi.gov.in/revenue/list-villages and https://dmsouthwest.delhi.gov.in/about-district/administrative-setup/village-panchayats/ . No new access, installation, product or travel-time claims.
- [x] Published via PR #109; main CI 42155241217 and IndexNow 42155813936 succeeded. Both pages and Delhi/Tricity regressions verified live.
- [ ] Next: inspect existing Punjab Bathinda district and Talwandi Sabo town guides for distinct visitor needs before editing; retain canonical URLs.

### 2026-11-07 Bathinda / Talwandi Sabo

- [x] Inspected main 0c135e4, open PRs, route inventory, prior ledger and sitemap. Separate review-only PR #108 and panel/payment PRs remain untouched.
- [x] Keep /gps-tracker/punjab/bathinda and /gps-tracker/punjab/bathinda/talwandi-sabo; no duplicate Bathinda city route or new sitemap entries.
- [x] Bathinda: train versus road-vehicle status, delayed-arrival instructions and onward destination. Talwandi Sabo: group reunion, changed return bookings and coach repositioning versus departure. Three authored cards and two shared visible/schema FAQs each.
- [x] Retain titles, H1, canonicals, Service geography, parent/sibling links; shared guide rendering supplies new descriptions, social metadata, WebPage and FAQ data. Add Bathinda-to-Talwandi planning link.
- [x] Geography checked 2026-11-07 at https://bathinda.nic.in/how-to-reach/ and https://bathinda.nic.in/tourist-place/takhat-sri-damdama-sahib/ . Use only station/destination facts; no schedules, distances, parking permissions, branch or installation guarantees.
- [x] Published via PR #111; main CI 42331014106 and IndexNow 42331342115 passed. Bathinda/Talwandi Sabo and Amritsar/Ajnala live checks passed; 2,035 URLs accepted by IndexNow (not evidence of Google indexing).
- [ ] Next: review existing Haryana Rohtak and Meham guides for substantive gaps; verify geography and existing canonical inventory first.

### 2026-11-08 Rohtak / Meham

- [x] Checked main 8325d1f, open PRs, prior ledger, registry and 2,035-URL sitemap. No unfinished routine city SEO batch; unrelated/review-only PRs untouched.
- [x] Keep /gps-tracker/haryana/rohtak and /gps-tracker/haryana/rohtak/meham; no new aliases or sitemap entries.
- [x] Rohtak: campus department, gate versus handover, unreceived items. Meham: exact office, document receipt, separate return collection. Three distinct sections and two additional visible/schema FAQs each.
- [x] Existing renderers provide specific titles/descriptions, social previews, WebPage/FAQ data, H1, self-canonicals and district/town navigation.
- [x] Sources checked 2026-11-08: https://rohtak.gov.in/public-utility-category/universities/ and https://rohtak.gov.in/divisions/sub-division/ . No officeholder, opening-time, access, branch, institutional partnership, installation or device guarantees.
- [x] Published PR #112; full pre-merge CI 42440378068 passed on retry after a test-server port collision. Main CI 42441050479 and IndexNow 42441368157 passed. Rohtak/Meham and Hisar/Samalkha live checks passed.
- [ ] Next: review existing Delhi Rohini and Pitampura guides, verify canonical mapping and distinct useful gaps. Northern town/locality backlog remains partial.

### 2026-11-09 Rohini commercial service guide

- [x] Inspected main 63267a8, open PRs, existing area registry, shared renderer, previous progress and 2,035-URL sitemap. No unfinished routine city batch; review-only/unrelated PRs untouched.
- [x] Preserve /gps-tracker/delhi/north-west/rohini. Pitampura is absent from registry and sitemap, contrary to the previous next-batch assumption; do not invent an existing URL.
- [x] Add distinct guidance for Mangalam Place versus Sector 10 district centre, equipment job versus service-van movement, and separate replacement/return handovers. Three visible sections, two additional visible/schema FAQs and specific page/social/WebPage description; retain title, H1, canonical and district/sibling navigation.
- [x] Geography checked 2026-11-09: https://dda.gov.in/architecture/district-centre . Source lists Mangalam Place Sector 3 and Twin District Centre Sector 10; no access, parking, affiliation, branch, installation or device guarantees.
- [x] Published PR #113; pre-merge CI 42553636138, main CI 42554163900 and IndexNow 42554654249 passed. Rohini and Dwarka/Najafgarh live verification passed.
- [ ] Next: verify Pitampura district mapping and distinct visitor need before proposing a new canonical; if mapping remains uncertain, improve an existing Punjab guide instead. Coverage remains partial.

### 2026-11-10 Pathankot / Delhi mapping finding

- [x] Inspected main 4d7efc6, open PRs, ledger, route registry and sitemap. No unfinished routine city batch; unrelated/review-only PRs untouched.
- [x] Preserve /gps-tracker/punjab/pathankot. Add three onward-transfer sections and two matching visible/schema FAQs; specific descriptions use shared metadata/rendering. Retain titles, H1, canonical and town navigation; link to Himachal planning. No new URLs.
- [x] Stable travel-hub context checked at https://pathankot.nic.in/ on 2026-11-10. No current road status, schedules, times, permits, branches, guaranteed installation or device claims.
- [x] Pitampura blocker identified: https://revenue.delhi.gov.in/sites/default/files/revenue/generic_multiple_files/central_north.pdf lists Pitampura revenue village under Central North/Shalimar Bagh. https://revenue.delhi.gov.in/revenue/district-offices lists 13 districts; Correction after full registry inspection: all 13 districts, including Central North, already exist; Pitampura was the missing area record. Other locality mappings have not been comprehensively revalidated. Do not add Pitampura under North West based on older tourism pages.
- [x] Pitampura prerequisite resolved below: use existing Central North district; no district rename or URL migration is required for this new locality.
- [x] Pathankot published via PR #114; CI 42745399578 / 42746066878 and IndexNow 42746896882 passed; Pathankot, Bathinda and Amritsar live verified.

### 2026-11-10 Pitampura new locality

- [x] Inspected main 8d73984, open PRs, route inventory, sitemap, prior progress and repository SEO requirements. No unfinished routine city batch; unrelated/review-only PRs untouched.
- [x] Correct previous assumption: Central North already exists in the 13-district registry. Add only /gps-tracker/delhi/central-north/pitampura, absent from source and live sitemap. Preserve every existing URL.
- [x] Mapping source checked 2026-11-10: https://revenue.delhi.gov.in/sites/default/files/revenue/generic_multiple_files/central_north.pdf (Pitampura revenue village, Shalimar Bagh subdivision); district confirmed at https://revenue.delhi.gov.in/revenue/district-offices . Do not infer precise neighbourhood boundaries from the village table.
- [x] Distinct content: selecting the Pitampura Dilli Haat venue, exhibitor-specific consignments, and later equipment returns. Source: https://delhitourism.gov.in/tourist_place/pitampura.html . No prices, opening hours, parking availability, entry permissions, branch, partnership or installation guarantees added.
- [x] Shared route generator provides title, description/social metadata, canonical, H1, visible/schema FAQs, Service/Breadcrumb data, parent/sibling links and sitemap entry. Update source inventory to 61 records and assert Pitampura's district explicitly. Existing district/sibling navigation discovers the new guide.
- [x] Published via PR #115; pre-merge CI 42782319611, main CI 42783137281 and IndexNow 42783918866 passed. Pitampura, Central North, Shalimar Bagh and Rohini verified live; sitemap increased only by Pitampura to 2,036 URLs.
- [ ] Next: review existing Sujanpur and Dhar Kalan (Pathankot) for distinct useful town guidance. Broader district/locality coverage remains partial; no comprehensive Delhi-boundary audit claimed.

### 2026-11-11 Sujanpur / Dhar Kalan, Pathankot

- [x] Inspected main 67ac81c, open PRs, previous ledger, route registry and live 2,036-URL sitemap. No unfinished routine city batch; unrelated/review-only PRs untouched.
- [x] Preserve /gps-tracker/punjab/pathankot/sujanpur and /gps-tracker/punjab/pathankot/dhar-kalan; no aliases or new sitemap entries.
- [x] Sujanpur: complete delivery addresses, several customer handovers at one vehicle stop, and dated address corrections. Dhar Kalan: camp road meeting point, vehicle versus activity schedules, and overnight hire assignments. Three distinct sections and two extra visible/schema FAQs each.
- [x] Shared renderer supplies specific page/social/WebPage descriptions, visible headings, source links and five FAQ pairs each; retain titles, H1, canonicals, Service geography, parent/sibling navigation and existing sitemap entries.
- [x] Geography verified 2026-11-11: https://pathankot.nic.in/public-utility/municipal-council-sujanpur/ and https://pathankot.nic.in/tourist-place/dhar-nature-retreat-and-awareness-camp/ . Use only municipality/camp location facts; no current activities, hours, prices, access permissions, branches, installation coverage or device guarantees claimed.
- [x] Published via PR #116; pre-merge CI 42948933373, main CI 42949530485 and IndexNow 42950037039 passed. Both pages and Talwandi Sabo/Ajnala regressions verified live; unchanged 2,036-URL sitemap accepted by IndexNow. Tricity basic HTTP/canonical/H1/indexability checks also passed.
- [ ] Next: assess existing Haryana Sonipat and Gohana guides for useful distinct gaps; verify exact route mapping first. Northern district/town/locality coverage remains partial.


### 2026-11-11 Sonipat / Gohana

- [x] Inspected main c3551f9, open PRs, previous ledger, existing routes and 2,036-URL live sitemap. No unfinished routine city SEO batch; unrelated/review-only PRs untouched.
- [x] Preserve /gps-tracker/haryana/sonipat and /gps-tracker/haryana/sonipat/gohana; no alternate city route or new sitemap entries.
- [x] Sonipat: industrial site-to-site transfers, returnable packaging balances and repeated shuttle circuits. Gohana: grain lot assignment, weighing-slip/load-cycle matching and onward unloading instructions. Three distinct sections and two extra visible/schema FAQs each.
- [x] Existing renderers provide titles, specific descriptions/social metadata, H1, canonicals, WebPage/FAQ/Service/Breadcrumb data and district/town navigation. Scope guide selection to Sonipat district and its Gohana town only.
- [x] Sources verified 2026-11-11: https://sonipat.gov.in/department/hsidc/ , https://sonipat.gov.in/sub-division/ and https://hsamb.org.in/grain-market . Use stable local context only; no current procurement, crop prices, weighing equipment availability, access, local branch, installation coverage or device guarantees claimed.
- [x] Published via PR #117; pre-merge CI 42972812454, main CI 42973480171 and IndexNow 42974116837 passed. Both pages and Rohtak/Meham verified live; unchanged 2,036-URL sitemap accepted by IndexNow.
- [ ] Next: assess existing Punjab Sangrur and Sunam guides for distinct useful gaps; verify canonical mapping and local sources first. District/town/locality coverage remains partial.


### 2026-11-12 Sangrur / Sunam

- [x] Inspected main a7c31f9, open PRs, prior progress, route registry and 2,036-URL live sitemap. No unfinished routine city batch; unrelated/review-only PRs untouched.
- [x] Preserve /gps-tracker/punjab/sangrur and /gps-tracker/punjab/sangrur/sunam; no alternate gate/town routes or sitemap additions.
- [x] Sangrur: city gate names versus nearby towns, premises versus landmark geofences, and corrected dispatch records. Sunam: named college destinations, dated visitor pickups and replacement vehicles with limited personal-data sharing. Three detailed sections and two extra visible/schema FAQs each.
- [x] Shared renderers supply descriptions/social metadata, headings, WebPage/FAQ data and source links; retain titles, H1, canonicals, Service geography and parent/town navigation. Add Sangrur-to-Sunam planning link.
- [x] Sources checked 2026-11-12: https://sangrur.nic.in/tourism/places-of-interest/ and https://sangrur.nic.in/public-utility-category/colleges/ . Use only gate/campus location facts; do not reuse historical administrative boundaries, distances, hours or institution counts. No partnership, transport-service, branch, installation-coverage or device guarantees added.
- [x] Published via PR #119; pre-merge CI 43219400042, main CI 43220345829 and IndexNow 43221202441 passed. Sangrur/Sunam and Pathankot/Sujanpur verified live; unchanged 2,036-URL sitemap accepted by IndexNow.
- [ ] Next: assess existing Haryana Yamunanagar and Jagadhri guides for distinct useful gaps; verify canonical mapping and official geography first. District/town/locality coverage remains partial.


### 2026-11-12 Yamunanagar / Jagadhri

- [x] Inspected main e9baf5e, open PRs, route registries, prior ledger and 2,036-URL live sitemap. No unfinished routine city batch; unrelated/review-only PRs untouched.
- [x] Preserve /gps-tracker/haryana/yamunanagar and /gps-tracker/haryana/yamunanagar/jagadhri; no duplicate district/city URLs or sitemap additions.
- [x] Yamunanagar: plywood specifications and quantity units, receiving condition records, and factory-to-receiver reporting pilot. Jagadhri: utensil set/quantity units, workshop processing stages, and finished versus unused material returns. Three distinct sections and two extra visible/schema FAQs each.
- [x] Shared renderers provide specific descriptions/social previews, headings, WebPage/FAQ data and sources; retain titles, H1, self-canonicals, Service geography and district/town navigation. Limit new guide selection to the intended district/town pair.
- [x] Local context verified 2026-11-12 at https://yamunanagar.nic.in/economy/ and https://yamunanagar.nic.in/town-jagadhri/ . Use stable industry and geography only; no current production statistics, branch, customer affiliation, installation coverage or cargo-sensing guarantees added.
- [x] Published via PR #120; pre-merge CI 43263747922, main CI 43264915859 and IndexNow 43265786737 passed. Yamunanagar/Jagadhri and Sonipat/Gohana verified live; unchanged 2,036-URL sitemap accepted by IndexNow.
- [ ] Next: assess existing Delhi Janakpuri and Vikaspuri guides; verify current district mapping, canonical inventory and distinct visitor needs before editing. Northern locality coverage remains partial.


### 2026-11-13 Janakpuri / Vikaspuri, Delhi

- [x] Inspected main 16d152c, open PRs, prior progress, existing routes and live sitemap. Previous Yamunanagar/Jagadhri publication reconciled above; no unfinished routine city batch. Unrelated/review-only PRs untouched.
- [x] Preserve /gps-tracker/delhi/west/janakpuri and /gps-tracker/delhi/west/vikaspuri. Current Revenue list confirms both under West; no new URL or district migration.
- [x] Janakpuri: office receiving requirements, sealed-packet references and undelivered returns. Vikaspuri: dated sports-session meeting points, consecutive group assignments and shared-kit reconciliation. Three substantive sections and two extra visible/schema FAQs each.
- [x] Shared rendering supplies specific page/social/WebPage descriptions, headings, source links and five FAQ pairs each. Retain titles, H1, self-canonicals, Service geography, parent/sibling navigation and sitemap entries; add related planning links between both guides.
- [x] Sources checked 2026-11-13: https://revenue.delhi.gov.in/revenue/list-villages , https://dda.gov.in/faq-1 and https://dda.gov.in/play-fields . Use only district/destination facts. No booking availability, venue affiliation, access permission, branches, installation coverage or device guarantees claimed.
- [x] Published via PR #121; pre-merge CI 43354259958, main CI 43354885964 and IndexNow 43355471083 passed. Both pages, Rohini/Pitampura and unchanged 2,036-URL sitemap verified live. IndexNow accepted 2,036 URLs with HTTP 200; Google indexing/ranking unverified. DDA direct fetches returned temporary 503; official indexed sources supported the geography.
- [ ] Next: inspect existing Himachal Pradesh Shimla and Solan coverage and prior authored content; select a useful missing improvement after route/source review. Northern district/town/locality coverage remains partial.


### 2026-11-13 Shimla / Solan follow-up

- [x] Inspected main f092135, open PRs, previous ledger, existing routes, shared metadata/schema flow and live sitemap. Janakpuri/Vikaspuri publication reconciled above. No unfinished authorized city batch; review-only and unrelated PRs untouched.
- [x] Keep /gps-tracker/himachal-pradesh/shimla and /gps-tracker/himachal-pradesh/solan; no aliases or new sitemap entries.
- [x] Shimla: distinguish Tutikandi ISBT from other city bus-stop references, confirm the incoming journey separately and retain changes to terminal/vehicle assignments. Solan: named receiving trader and produce lot, accepted/rejected quantities and onward instructions. Two additional sections and two visible/schema FAQs per page; preserve earlier useful guidance.
- [x] Update page/social/WebPage descriptions; retain titles, H1, self-canonicals, City-in-State Service geography and existing hub links. Add official source links and Solan-to-Shimla navigation. FAQ rendering and JSON-LD use the same data.
- [x] Sources checked 2026-11-13: https://hpshimla.nic.in/local-transportation-and-parking/ and https://hpsamb.hp.gov.in/solan_market . Use only stable terminal/market facts. Do not reproduce fares, schedules, seasonal arrival figures, parking/access promises, local branches or installation guarantees.
- [x] Published via PR #122; pre-merge CI 43358482129, main CI 43359145837 and IndexNow 43359770629 passed. Shimla/Solan full live checks, Baddi/Kangra regressions and unchanged 2,036-URL sitemap passed. IndexNow accepted all URLs with HTTP 200; Google indexing/ranking unverified. Solan official reference was readable via web retrieval but direct fetch returned temporary 503.
- [ ] Next: review Punjab Patiala and Rajpura existing coverage for distinct missing guidance, retaining established canonicals. District/town/locality coverage remains partial.


### 2026-11-13 Patiala / Rajpura follow-up

- [x] Inspected main 80be1a8, open PRs, existing district/town guides, route inventory, previous ledger and live 2,036-URL sitemap. Prior Shimla/Solan publication reconciled above. No unfinished routine SEO batch; unrelated/review-only PRs untouched.
- [x] Preserve /gps-tracker/punjab/patiala and /gps-tracker/punjab/patiala/rajpura; no alternate Patiala city URL or sitemap additions.
- [x] Keep earlier service-round/warehouse guidance. Add Patiala named heritage itineraries and split-group return bookings; Rajpura booked technical destinations and equipment-identity/collection records. Two additional sections and two additional shared visible/schema FAQ pairs per page, for five authored sections and seven FAQs each.
- [x] Specific descriptions flow through existing page/social/WebPage metadata. Retain titles, H1, self-canonicals, correct district/town Service geography and internal links. Add location-specific official reference links only on the intended district/town pages.
- [x] Sources checked 2026-11-13: https://patiala.nic.in/tehsil/ , https://patiala.nic.in/architecture/ and https://www.nsic.co.in/NTSC/Index . Use stable place names only. No visitor hours, fees, access or parking availability, NSIC affiliation, service eligibility, local branches or installation guarantees claimed. Earlier ITI search was not used because its direct source returned 404.
- [x] Published via PR #123; pre-merge CI 43456499258, main CI 43457426012 and IndexNow 43458330079 passed. Patiala/Rajpura full live checks and Sangrur/Sunam regressions passed; unchanged 2,036-URL sitemap. IndexNow verified merge 2dfa1d21dba7d8ff380aaf24e989e6f7aca017d4 and accepted all URLs with HTTP 200; Google indexing/ranking unverified.
- [ ] Next: inspect existing Haryana Kurukshetra and Pehowa guides for missing authored local guidance, preserving established canonical routes. Regional district/town/locality coverage remains partial.


### 2026-11-13 Kurukshetra / Pehowa

- [x] Inspected main 2dfa1d2, open PRs, previous ledger, route registries, metadata/schema rendering and live sitemap. Patiala/Rajpura publication reconciled above. No unfinished routine city SEO batch; unrelated/review-only PRs untouched.
- [x] Preserve /gps-tracker/haryana/kurukshetra and /gps-tracker/haryana/kurukshetra/pehowa; no alternate URLs or sitemap additions.
- [x] Kurukshetra: incoming paddy versus processed rice, milling by-product dispatches and tractor/trailer reassignment. Pehowa: individual dairy collection lots, receiving quality/temperature evidence and reusable-can returns. Three authored sections and two extra visible/schema FAQs per page.
- [x] Scope guide selection to Kurukshetra district and Pehowa town. Existing renderers supply specific descriptions/social previews, headings, WebPage/FAQ data and source links. Retain titles, H1, self-canonicals, Service geography and parent/town navigation.
- [x] Sources verified 2026-11-13: https://kurukshetra.gov.in/economy/ , https://kurukshetra.gov.in/subdivision-pehowa-district-kurukshetra/ and https://cisharyana.in/home/industries_list?dept_id=3&distt_id=11 . Use only stable crop/industry/address context; the economy page includes historical Gazetteer material, so no production figures or old highway numbers are reused. The registry supports a Pehowa milk-foods address, not current operations, customer affiliation or transport-service availability. No branches, installation coverage, temperature sensors or trailer-tracking guarantees added.
- [x] Published via PR #124; pre-merge CI 43459645001, main CI 43460622964 and IndexNow 43461529392 passed. Both pages, Yamunanagar/Jagadhri regressions, Thanesar guide isolation and unchanged 2,036-URL sitemap verified live. IndexNow verified production merge 3eb40244f30b56ef27398e6ebf325daa9f800a91 and accepted all URLs with HTTP 200; Google indexing/ranking unverified.
- [x] Next-batch mapping review completed below: Shahdara is a North East subdivision in the current Revenue list, not an existing district route. Improve verified East Delhi pages first; do not add a Shahdara district URL.


### 2026-11-13 Gandhi Nagar / Patparganj, East Delhi

- [x] Inspected main 3eb4024, open PRs, previous ledger, route registries, metadata/schema rendering, repository requirements and live 2,036-URL sitemap. Reconciled Kurukshetra/Pehowa publication above. No unfinished authorized SEO batch; unrelated/review-only PRs untouched.
- [x] Mapping correction: https://revenue.delhi.gov.in/revenue/list-villages lists Shahdara under North East and Gandhi Nagar/Patparganj under East. The 13-district registry and https://revenue.delhi.gov.in/revenue/district-offices contain no Shahdara district. Shahdara is also absent from the locality registry/sitemap. No invented district route, boundary migration or broad Delhi mapping audit claimed.
- [x] Preserve /gps-tracker/delhi/east/gandhi-nagar and /gps-tracker/delhi/east/patparganj. Add three distinct sections and two additional visible/schema FAQs each: Gandhi Nagar garment assortments, multi-buyer parcel transfers and exchanges; Patparganj maintenance appointments, fitted/unused/removed parts and vehicle dwell versus service work.
- [x] Existing renderers supply specific page/social/WebPage descriptions, headings, source links and five FAQ pairs per page. Retain titles, H1, self-canonicals, Place-in-East-District Service geography, parent/sibling links and existing sitemap entries. Add related planning links between both guides and scope selection to East district.
- [x] Sources checked 2026-11-13: https://delhiplanning.delhi.gov.in/sites/default/files/Planning/2026-27/2026-27/vol_i_2026-27_updated.pdf (Gandhi Nagar garment market only) and https://industries.delhi.gov.in/industries/export-promotion-cell (Patparganj industrial estate only), plus Revenue mapping above. No redevelopment completion, market rankings, current estate occupancy, opening hours, access rights, branch, partnership, fitting coverage or device guarantees claimed. Both references subsequently returned direct HTTP 200; the downloaded PDF and Industries HTML confirmed the cited context after intermittent web-tool timeouts.
- [x] Published via PR #125; pre-merge CI 43462776738, main CI 43463923093 and IndexNow 43464682654 passed. Gandhi Nagar/Patparganj and Janakpuri/Vikaspuri/Vishwas Nagar verified live. IndexNow verified d331f5dbe704510787798530d38d7bd2cd19e83d and accepted 2,036 URLs with HTTP 200; Google indexing/ranking unverified.
- [ ] Next: assess a useful Shahdara locality guide under North East, using the current Revenue mapping and a distinct verified visitor need; check for intervening coverage before adding any route. Regional district/town/locality coverage remains partial.


### 2026-11-14 Shahdara locality

- [x] Inspected main d331f5d, open PRs, prior ledger, source routes, sitemap and required checks. PR #125 publication reconciled above; no unfinished routine SEO batch. Unrelated/review-only work untouched.
- [x] Shahdara absent from existing registry/sitemap. Add only /gps-tracker/delhi/north-east/shahdara; preserve all existing URLs and do not create a Shahdara district route.
- [x] Mapping/address verified 2026-11-14 at https://revenue.delhi.gov.in/revenue/list-villages and https://revenue.delhi.gov.in/revenue/sub-division-offices ; corroboration: https://dmnortheast.delhi.gov.in/administrative-setup/ . Use the current North East mapping and distinguish the Shahdara subdivision name from the Nand Nagri office address. No precise neighbourhood-boundary claim.
- [x] Three authored sections and two additional visible/schema FAQs: actual appointment destination, separate return assignment and private document handling. No office affiliation, appointment outcome, entry/parking availability, branch, installation coverage, device specifications or pricing promises.
- [x] Shared rendering supplies title, description/social metadata, canonical, H1, WebPage/Service/FAQ/Breadcrumb data, parent/sibling navigation and sitemap entry. Add Nand Nagri related link; inventory assertion now 62 records and explicit North East mapping.
- [x] Published via PR #127; pre-merge CI 43551221482, main CI 43551726806 and IndexNow 43552150120 passed. Shahdara content/schema, parent/sibling discovery, Gandhi Nagar/Patparganj regressions and 2,037 unique sitemap URLs verified live. Exact production merge 697d247d6c3ae100d07eb5b83b502d62f581bb1e confirmed; IndexNow HTTP 200. Google indexing/ranking unverified.
- [ ] Next: inspect existing Himachal Kangra/Dharamshala content for a distinct substantive improvement, retaining established canonical routes. Regional coverage remains partial.


### 2026-11-14 Kangra / Dharamshala heritage follow-up

- [x] Inspected main 697d247, open PRs, existing content, source routes, live sitemap and required checks. Reconciled Shahdara publication above. No unfinished authorized city batch; unrelated/review-only PRs untouched.
- [x] Preserve /gps-tracker/himachal-pradesh/kangra and its #dharamshala section; no separate Dharamshala, museum or fort URL. Existing airport and district guidance retained.
- [x] Add two substantive sections and two visible/schema FAQs: Kangra Art Museum in Dharamshala versus Kangra Fort destination naming, and revised sightseeing stops versus completed visits. Six authored cards and six FAQ pairs total; update shared page/social/WebPage description and add official source links. Preserve title, H1, canonical, Service geography, navigation and sitemap.
- [x] Sources checked 2026-11-14: https://himachaltourism.gov.in/destination/dharamshala/ and https://hpkangra.nic.in/tourist-place/kangra-fort/ . Use only attraction names/location; no current opening hours, ticket prices, parking availability, journey times, access, venue affiliation, branches or fitting guarantees. Tourism search retrieval supports the museum location; subsequent open timed out, so no availability claim.
- [x] Published via PR #128; pre-merge CI 43568891563, main CI 43569295814 and IndexNow 43569742147 passed. Kangra full live checks (six cards/six FAQ pairs and retained airport section), Shimla/Solan regressions and unchanged 2,037-URL sitemap passed. Production merge 60af611218d250cf01aa16e1b030da806ca56ab6 verified; IndexNow accepted 2,037 URLs with HTTP 200. Google indexing/ranking unverified.
- [ ] Next: review existing Punjab Ludhiana and Khanna content for distinct useful gaps; verify route inventory and sources before editing. Regional coverage remains partial.


### 2026-11-14 Ludhiana / Khanna follow-up

- [x] Inspected main 787cd978, open PRs, prior ledger, route registries, shared metadata/schema flow, live sitemap and current required workflow. Reconciled Kangra/Dharamshala publication above. No unfinished authorized city batch; retain intervening Shop changes and leave unrelated/review-only PRs untouched.
- [x] Preserve /gps-tracker/punjab/ludhiana and /gps-tracker/punjab/ludhiana/khanna; no alternate city URLs or sitemap additions.
- [x] Retain supplier/job-work and market/weight/return guidance. Add Ludhiana cycle-parts carton-to-order reconciliation and damaged/short package decisions; Khanna conditional sampling holds and split-load receiving records. Two additional sections and two additional visible/schema FAQs each: five authored sections and seven FAQ pairs per page.
- [x] Updated shared page/social/WebPage descriptions. Existing renderers preserve titles, H1, self-canonicals, district/town Service geography, source links and parent/town navigation; FAQ rendering and JSON-LD use the same records.
- [x] Official sources checked 2026-11-14: https://mcludhiana.gov.in/ (stable cycle-parts industry context only) and https://ludhiana.nic.in/about-district/district-at-a-glance/ (Khanna market-committee context only). Do not reuse dated office holders, population, statistics or schedules. New operating examples are conditional planning guidance, not regulatory sampling requirements, local branches, fitting coverage, cargo-sensor features or quality guarantees.
- [x] Published via PR #131, merge 0e287b6dd14ae5d115a453497cc643ce33cb71e5. PR CI 43621933652 and main CI 43622423361 passed 140 tests and the 2,037-URL SEO audit; both live guides and Patiala/Rajpura regressions passed. IndexNow 43622933712 verified production and accepted 2,037 URLs (HTTP 200). Google indexing/ranking unverified.
- [ ] Next: inspect existing Haryana Ambala district and Ambala Cantt coverage for distinct missing local guidance; retain established canonical routes. Regional district/town/locality coverage remains partial.


### 2026-11-15 Ambala Cantt instrument-delivery follow-up

- [x] Inspected main 0e287b6, open PRs, route registries, existing district/City/Cantt content, sitemap and CI requirements. No unfinished authorized city batch; unrelated and review-only PRs untouched. Reconciled PR #131 publication above.
- [x] Preserve /gps-tracker/haryana/ambala/ambala-cantt and earlier station-pickup guidance. Add instrument identity/accessory reconciliation and receipt versus calibration/commissioning handovers: five authored sections and seven visible/schema FAQs total. Ambala district and Ambala City retain their existing scope; no new route or alternate spelling.
- [x] Updated description flows to page/social/WebPage metadata; retain title, H1, self-canonical, City Service geography, district/sibling navigation and sitemap. Additional official industry source is shown only on Ambala Cantt.
- [x] Source checked 2026-11-15: https://cisharyana.in/home/industries_list?dept_id=&distt_id=&per_page=650 identifies instrument-business addresses in Ambala Cantt; https://www.sipconinstrument.com/contact/ corroborates the Cantt industrial-estate location. Use address context only, not operating status, supplier affiliation, calibration accreditation, installation availability or cargo-sensor guarantees. Existing district travel source retained.
- [x] Published via PR #132, merge d816d38ff22096e11242cd5082500acbd9c4af60. PR CI 43669508570 and main CI 43669884218 passed 140 tests and the 2,037-URL audit. Exact production commit, Ambala Cantt content/schema, district/City regressions and unchanged sitemap verified. IndexNow 43670338559 accepted 2,037 URLs with HTTP 200; Google indexing/ranking unverified.
- [ ] Next: inspect existing Delhi New Delhi/Connaught Place guides for distinct missing guidance, preserving existing routes. Northern district/town/locality coverage remains partial.


### 2026-11-15 Connaught Place pickup and market follow-up

- [x] Inspected main d816d38, open PRs, prior progress, New Delhi/Connaught Place content, existing routes, sitemap and required checks. No unfinished authorized city batch; unrelated/review-only work untouched. Reconciled PR #132 publication above.
- [x] Preserve /gps-tracker/delhi/new-delhi/connaught-place and earlier delivery sections. Add Palika Bazaar shop/vehicle separation and stale-update handling, plus Rajiv Chowk exit/meeting/boarding coordination. Five authored sections and seven shared visible/schema FAQs total; no separate Palika/Rajiv Chowk URL.
- [x] Updated page/social/WebPage description, retained title/H1/self-canonical, Service geography, parent/sibling links and sitemap entry. Additional official destination links render only on Connaught Place.
- [x] Geography verified 2026-11-15: https://delhitourism.gov.in/shopping/palika_bazar.html (underground market below Inner Circle) and https://delhitourism.gov.in/dt/delhi_delicacies/connaught_place.html (Rajiv Chowk connection). Do not reuse opening hours, prices, crowd estimates, parking availability or access rights. No branch, installation or uninterrupted underground positioning guarantee.
- [x] Published via PR #133, merge 5672172f7ba826e93ddcf7f9ae531880249d7df9. PR CI 43679355193 and main CI 43679837143 passed 140 tests and full 2,037-URL SEO audit. Exact production commit, Connaught Place content/schema, New Delhi/Chanakyapuri regressions and unchanged sitemap verified. IndexNow 43680255444 accepted 2,037 URLs with HTTP 200; Google indexing/ranking unverified.
- [ ] Next: review Himachal Mandi/Kullu existing guides and district backlog for a distinct useful improvement; retain existing routes and avoid duplicate locality pages. Regional coverage remains partial.


### 2026-11-15 Mandi / Kullu destination follow-up

- [x] Inspected main 5672172, open PRs (including unrelated draft #134), earlier progress, Himachal routes, existing Mandi/Kullu plans and sitemap. No unfinished authorized city batch. PR #133 publication reconciled above.
- [x] Preserve /gps-tracker/himachal-pradesh#mandi and #kullu on the state canonical. No new district, Rewalsar, Naggar or spelling-alias URLs; these remain substantive hub sections, not complete locality coverage.
- [x] Retain distribution and passenger guidance. Add two steps each for named Rewalsar shrine/group regrouping and Naggar attraction/approved itinerary changes; six steps per existing section. Add two shared visible/schema FAQs (18 total), update headings and shared descriptions, and scope additional official links to the relevant section. Existing title, H1, canonical, State Service geography, navigation and sitemap retained.
- [x] Sources checked 2026-11-15: https://hpmandi.nic.in/tourist-place/riwalsar/ and https://hpkullu.nic.in/places-of-interest/ . Use stable attraction names/location only; no travel times, road openings, prices, access/parking availability, affiliations, branches or fitting guarantees.
- [x] Published via PR #135, merge a7233fa6cff9654d71992d462159d088c553f0ad. PR CI 43694339338 and main CI 43694938216 passed 140 tests and the full 2,037-URL audit. Exact production commit, Mandi/Kullu sections, 18 FAQs, Kangra/Shimla regressions and unchanged sitemap verified. IndexNow 43695399126 accepted 2,037 URLs (HTTP 200); Google indexing/ranking unverified.
- [ ] Next: review Punjab Jalandhar/Phagwara existing guidance for a distinct substantive gap; keep established canonicals. Northern district/town/locality coverage remains partial.


### 2026-11-16 Jalandhar / Phagwara follow-up

- [x] Inspected main a7233fa, open PRs, existing routes/content, metadata/schema rendering, prior progress and required CI. No unfinished authorized city batch; unrelated/review-only PRs remain untouched. Reconciled PR #135 publication above.
- [x] Preserve /gps-tracker/punjab/jalandhar and /gps-tracker/punjab/kapurthala/phagwara. No duplicate Jalandhar city URL or Phagwara district remapping; sitemap entries retained.
- [x] Add Jalandhar team-kit venue receiving and event loan-equipment returns; Phagwara approved part substitutions and parts receipt versus repair completion. Two new sections and two visible/schema FAQs each (five sections/seven FAQ pairs per page). Preserve earlier useful guidance.
- [x] Specific descriptions flow through page/social/WebPage metadata; existing titles, H1, self-canonicals, district/town Service geography, source links and internal navigation retained.
- [x] Sources rechecked 2026-11-16: https://jalandhar.nic.in/sportshub/ and https://kapurthala.gov.in/about-district/ . Stable sports-goods/spare-parts and Phagwara geography only. New examples are conditional operating advice, not venue affiliation, current factory operations, parts compatibility, repair outcomes, branches or fitting guarantees. No dated statistics reused.
- [x] PR #136 publication reconciled from its recorded evidence: merge 25dda2b473f8c9c92962760a01a7864052cca7c2; PR CI 43814762469 and main CI 43815472802 passed. Exact deployment, both live guides and 2,037-URL sitemap recorded verified. IndexNow 43816008659 accepted submission; Google indexing/ranking remains unverified.
- [x] Panipat/Samalkha guidance prepared in PR #138; publication continuation recorded below. Regional district/town/locality coverage remains partial.


### 2026-11-16 Panipat / Samalkha review branch

- [x] Continued from main 25dda2b and PR #136 handoff; inspected existing guides and prior PR #98. Preserved both canonical routes and existing navigation/schema rendering.
- [x] Panipat: add partial textile acceptance and onward-carrier handovers. Samalkha: add staged casting collections and reworked-versus-replacement identification. Each guide now has five sections and four authored FAQs (seven with three shared FAQs).
- [x] Update shared page/social/WebPage descriptions. No new routes, schema claims, branches, fitting guarantees or product capabilities.
- [x] Official industry context rechecked 16 November 2026 at https://panipat.gov.in/industries/ . The source describes textile activity and Samalkha foundries; new workflows are conditional operating guidance, not assertions about individual businesses.
- [x] Local validation: full source SEO checks, focused ESLint, 140/140 regression tests, production build, rendered Haryana district/town checks and the full 2,037-URL SEO audit passed. Both changed pages have seven matching visible/schema FAQs, one H1 and the existing canonical.
- [x] Original draft validation completed: hosted SEO and Build Quality run 43849520138 passed for b3b92ac0341cddaaadf75f7b63c588b90c9a3ae9. Publication had not occurred at that checkpoint.
- [x] Resumed PR #138 on 18 November 2026 under this city-SEO chat's standing authorization for routine merge/publication after checks. Inspected current main 63131fe, open drafts #138/#139/#140 and existing URLs; no duplicate implementation or unrelated PR merge. Official Panipat industry source rechecked; conditional workflow guidance and existing canonical routes retained.
- [ ] Publication gate: rerun hosted full source SEO, lint, regression, production build, rendered SEO and browser checks against current main before merging #138. Then verify production commit, both live guides, metadata/canonicals, seven visible/schema FAQs each, navigation and sitemap. Final CI/deployment/IndexNow evidence will be recorded in PR #138; reconcile here on the next repository change. Google indexing/ranking remains unverified.
- [ ] Next: resume the existing priority-location homepage-discovery draft #140, then Delhi locality draft #139; do not create duplicate pages or reimplement these batches. Regional coverage remains partial.


### 2026-11-24 Pan-India expansion and prior publication reconciliation

- [x] PR #138 published: merge `29a11316165b7f4f0358c00ae802ec44de06dfa7`; PR CI 44323181698, main CI 44324514090 and IndexNow 44325729817 passed. Panipat/Samalkha live content, seven FAQ pairs each, exact deployment and 2,037-URL sitemap verified. This supersedes the earlier pending #138 publication gate.
- [x] PR #140 published: merge `a7fd38241814ac80c81c1c71da3ea9e1364168f4`; PR CI 45311868241 and main CI 45312722919 passed 141 tests and the 2,037-URL audit. Five priority-city homepage links, contact form mobile inputs and public-phone consistency verified on production, with mobile/no-JavaScript journeys and exact deployment. IndexNow 45313525154 accepted 2,037 URLs with HTTP 200. Google indexing/ranking unverified.
- [x] User expanded scope to Pan India. Inspected current main, open SEO drafts, route registries and live sitemap; the first national batch improves existing `/gps-tracker-india` navigation, rollout planning and schema without adding duplicate routes.
- [x] [Pan-India inventory and ordered backlog](pan-india-seo-progress.md) now tracks 32 state/UT hubs, four remaining missing UT guides, existing draft continuation and publication checks. Follow that ledger in subsequent national batches; northern locality coverage remains active and partial.
- [x] National discovery #144, buyer-information #108, Delhi locality #139 and Puducherry #146 are published; do not recreate their changes. Combined review PR #142 and unrelated panel/shop PRs remain untouched.
- [ ] Next missing-UT batch: Jammu and Kashmir, then Ladakh and Andaman and Nicobar Islands; continue East India improvements after the ordered UT backlog.


### 2026-11-24 shared buyer-information SEO continuation

- [x] National hub PR #144 published and verified; final evidence reconciled in [Pan-India progress](pan-india-seo-progress.md). The historical 31-hub baseline expanded to 32 hubs after Puducherry #146; four UT hubs remain missing.
- [x] Resume existing PR #108 with current main 51b6981, preserving current homepage/mobile/contact improvements and both panel deployment guards. Add its existing preview guard without disabling main. No unrelated PR merge or duplicate URL.
- [x] Reuse the existing native four-answer FAQ, server-rendered product specifications/descriptive Product schema and school-bus software-intent fixes. Carry the previously validated #142 native FAQ browser coverage into the current Home test without importing other #142 changes.
- [x] PR #108 publication and exact production verification are recorded above. PR #139 and #146 are now also published; see the 25 and 28 November release entries below. Google indexing/ranking remains unverified.


### 2026-11-25 Delhi handover continuation

- [x] PR #108 published at `816e77570f2980fbc21e239fab3db4b38c3f6f93`; PR CI 45360016920 / main CI 45360998315 passed 147 regressions, build/lint/source/rendered SEO (2,037 URLs) and browser suites. Exact live commit and buyer pages verified; IndexNow 45361863485 accepted 2,037 URLs with HTTP 200. This supersedes the earlier pending #108 publication gate.
- [x] Resume existing #139 on that current main, retaining both Delhi canonical routes and all current shared changes. Current standing user release authorization supersedes the original draft's review-only hold; no combined #142 or unrelated PR merge.
- [x] Four authored planning sections and six visible/schema FAQs each; descriptions, existing titles/H1, self-canonicals, parent/sibling navigation and sitemap entries retained. No new geographic, device or installation promises. Source facts and mobile verification plan recorded in [Pan-India progress](pan-india-seo-progress.md).
- [x] PR #139 published 25 November; exact merge/production commit `2eb3bd6f97f00cafb5131b67ffd60a8179abc8cf`, PR CI 45535253385, main CI 45536061902 and IndexNow 45536728011 passed. See [Pan-India progress](pan-india-seo-progress.md) for the complete release record.
- [x] Next missing UT, Puducherry, published 28 November via PR #146; see the release entry below. Google indexing/ranking remains unverified.


### 2026-11-28 Puducherry four-region release

- [x] Resumed existing PR #146 against current main after checking the route inventory, state/UT registry, sitemap, open SEO PRs, `docs/pan-india-seo-progress.md` and this maintenance ledger. No Puducherry/Pondicherry alias existed; one canonical route only.
- [x] Published `/gps-tracker/puducherry` via [PR #146](https://github.com/skdhall450-code/navii-gps-pro/pull/146), merge and production commit `a9043d2656d1bf83caa4bf64bcf44a16971d6c3a`. The page covers four regions, a three-step rollout checklist and four visible/schema FAQ pairs, with official geography sources, unique metadata, canonical, WebPage/Service/BreadcrumbList schema and internal directory/contact links.
- [x] Official geography sources checked 28 November 2026: Government of Puducherry Districts https://www.py.gov.in/districts ; Department of Rural Development District Profile https://drda.py.gov.in/district-profile ; Local Administration Department, Oulgaret Municipality https://lad.py.gov.in/node/1501 . The official directory distinguishes two districts and two additional administrative units. No four-district claim, local office, fitting guarantee, device capability, price or service-availability claim was added.
- [x] PR CI [46100185366](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46100185366) passed source SEO, lint, 147/147 regressions, QR verification, production build, all 2,038 rendered URLs and browser suites, including Puducherry at 320/390px with JavaScript on/off. Main CI [46100692156](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46100692156) passed on the merge commit; Vercel deployment status was success.
- [x] IndexNow [46101244412](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46101244412) verified the exact production commit and accepted 2,038 URLs with HTTP 200. This is submission acknowledgement, not Google indexing/ranking evidence.
- [x] Direct browser/container retrieval of the new page, robots.txt and sitemap.xml was unavailable due web-fetch/DNS limitations. No direct page HTTP 200 is claimed; deployment and IndexNow exact-commit/sitemap acknowledgement are verified separately. No domain/DNS changes.
- [ ] Next: Jammu and Kashmir, Ladakh and Andaman and Nicobar Islands; assess Lakshadweep only if research supports a substantive guide. Then continue East India improvements. Keep the five northern priority locations and existing canonical routes active; international expansion remains on hold.


### 2026-11-28 Jammu and Kashmir missing-UT candidate

- [ ] Current main `ed31adf853b029712180a7f31d458bcc0ce82f54` inspected along with the state registry, dedicated-route discovery guard, sitemap generator, open PR inventory and both durable SEO ledgers. Existing #146 Puducherry release is reconciled; no Jammu and Kashmir canonical route exists in the current route registry.
- [ ] Candidate branch `seo/jammu-kashmir-ut-guide-20261128` adds one dedicated `/gps-tracker/jammu-and-kashmir` hub and one North India Union Territory registry entry. No district/city pages, aliases or alternative URLs.
- [ ] Official district/administrative sources checked 28 November 2026: J&K GAD district directory https://jkgad.nic.in/En/Useful_Links.aspx ; official district portal https://jammukashmir.s3waas.gov.in/ ; Divisional Commissioner Jammu https://divcomjammu.gov.in/ ; Divisional Commissioner Kashmir https://divcomkashmir.jk.gov.in/ ; J&K CAMPA geographical profile (printed pages 6–7) https://www.campa.jk.gov.in/home/viewfile/report_pdfJK_Campa3431710156930.pdf . The guide lists the ten Jammu Division districts (Kathua, Jammu, Samba, Udhampur, Reasi, Rajouri, Poonch, Doda, Ramban, Kishtwar) and ten Kashmir Division districts (Anantnag, Kulgam, Pulwama, Shopian, Budgam, Srinagar, Ganderbal, Bandipore, Baramulla, Kupwara). The current district portals/divisional pages were cross-checked against the older division-wise CAMPA profile.
- [ ] Page candidate provides district-base/route handover guidance, unique title/description, canonical, social metadata, WebPage/Service/FAQ/Breadcrumb schema, four visible/schema FAQs, official source links, contact and national-directory navigation. No local office, installation, network, price, device or guarantee claim.
- [ ] Browser acceptance added to the existing Home suite for 320/390px with JavaScript enabled/disabled; it verifies both division groups, all 20 district names, visible/schema FAQ parity, canonical/metadata, India directory discovery and no horizontal overflow. The new SEO branch is included in the existing Vercel preview-disabled guard; the guard regression is updated, not bypassed.
- [ ] Publication remains pending until exact PR-head CI, source SEO, lint, full regression/build/rendered audit and hosted browser checks pass. Then merge under the user's standing public SEO authorization and verify exact production commit, live page and sitemap. IndexNow acceptance is only submission evidence; Google indexing/ranking remains unverified.
- [x] Published via PR #147 as `be4183d8381e25123611a639804a6eeec6980906`; exact-head PR CI 46102466858 and main CI 46103014527 passed, 2,039-URL rendered audit passed, Vercel commit status was success and IndexNow 46103644362 accepted the production sitemap. Google indexing/ranking remains unverified.
- [ ] Next: complete Ladakh PR #148 through exact-head CI and browser validation, then Andaman and Nicobar Islands. Preserve all five northern priority locations and existing canonicals; international expansion remains on hold.


### 2026-11-28 Ladakh eight-district candidate

- [x] Research confirms the current eight notified district names: Leh, Kargil, Sham, Nubra, Changthang, Zanskar, Drass and Sankoo. April 2026 Gazette S.O.180 created five new districts; October 2026 S.O.284 created Sankoo from Kargil. The earlier seven-district count is no longer current.
- [x] Candidate branch `seo/ladakh-eight-district-guide-20261128` adds one canonical `/gps-tracker/ladakh` page and one North India UT registry entry; no district subpages or alternate spellings.
- [x] Page includes source-backed district/headquarters cards, four visible/schema FAQs, unique metadata, self-canonical, WebPage/Service/FAQ/Breadcrumb schema, official government links, and cautious route/SIM/device reporting guidance. It makes no continuous coverage, road access, local office or fitting availability claims.
- [x] Browser acceptance covers eight districts, four FAQ pairs, canonical/metadata, directory discovery and responsive no-JS layout at 320/390px; exact branch remains preview-disabled in Vercel and regression guard.
- [x] Published via PR #148 as `3304778b81452a86747d6c00e916a46528c0082b`; exact PR-head CI [46117720945](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46117720945) passed source SEO, lint, regressions, build, rendered SEO and responsive browser checks. The exact main commit's Vercel status later reported deployment completed.
- [x] Next batch is Andaman and Nicobar Islands; its exact PR-head validation is recorded below. Preserve all five northern priority locations and existing canonicals.


### 2026-11-28 Andaman & Nicobar island-aware candidate

- [x] Official UT Administration lists three districts: South Andaman, North & Middle Andaman and Nicobar.
- [x] State Transport Authority minutes distinguish road connectivity across the three Andaman districts from Nicobar's separate islands connected by maritime transport, with island-specific commercial vehicle permits.
- [x] Official VLT & EAS portal describes the UT's AIS-140 solution and enlistment/activation process. Copy explicitly does not claim NAVII or any particular product is enlisted or approved.
- [x] One canonical candidate route `/gps-tracker/andaman-and-nicobar-islands`; three district cards, five visible/schema FAQs, official source links, route/ferry handover guidance and device/SIM verification.
- [x] Registry discovery and Vercel preview-disable regression guard updated; mobile/no-JS browser acceptance added for 320px and 390px.
- [x] Exact PR-head workflow [46147466063](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46147466063), job 140986563101, passed SEO source validation, lint, 147/147 regressions, QR verification, production build, the full 2,041-public-URL rendered audit and all Chromium browser suites. The A&N mobile/no-JS journey passed at 320px and 390px, including three district cards, five visible/schema FAQs, canonical/metadata, India-directory discovery and no overflow.


### 2026-11-29 Andaman & Nicobar exact-head validation

- [x] Current main before this batch was `3304778b81452a86747d6c00e916a46528c0082b`; PR #149 head `0b7b0626972ecb376af7724fc728aeaf938c125a` was 11 commits ahead and zero behind. The branch adds one canonical UT route and registry entry; no duplicate aliases.
- [x] Official source verification: Administration's current profile lists three districts; STA meeting minutes dated 15 May 2025 distinguish road-linked Andaman districts from Nicobar islands connected by maritime transport and island-specific commercial permits; the UT's VLT & EAS portal describes AIS-140 and its vendor enlistment/testing process. The page does not claim NAVII or any NAVII device is enlisted or approved.
- [x] The earlier rendered audit failure in run [46133879938](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46133879938) was a genuine title-brand validation issue: the A&N page lacked the required NAVII brand suffix. The current head adds the title correction; exact-head run [46147466063](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46147466063) passed all required checks. Earlier failure evidence remains in GitHub Actions.
- [x] Exact-head CI passed 147 regression tests, source SEO, lint, customer QR, production build, all 2,041 public URLs and GPS/product/Home/Shop Chromium suites. Dedicated A&N mobile/no-JS browser checks passed at 320/390px, all three district cards, five visible/schema FAQs, canonical/metadata, India directory discovery and no horizontal overflow.
- [x] Superseded by the 29 November release reconciliation below: PR #149 merged; exact main CI and Vercel commit status passed; IndexNow accepted the 2,041-URL sitemap. Direct live page/robots/sitemap retrieval and Google indexing/ranking remain separately unverified.

 
### 2026-11-30 Lakshadweep release reconciliation

- [x] Before the batch, current main was `4a1fcb77df093eea1140b5974e5a82d8642f31da`; rechecked open PRs, route registry, sitemap generator, India hub, robots rules and the existing progress ledger. PR #149 was already published. #145 remains a separate draft public phone-routing correction; #142 remains a combined review draft. Neither was merged or changed.
- [x] Primary sources: Lakshadweep Administration's [Islands directory](https://lakshadweep.gov.in/islands/) and [administrative setup](https://lakshadweep.gov.in/about-lakshadweep/administrative-setup/), [Road Transport Department](https://lakshadweep.gov.in/department-of-road-transport/), [Port, Shipping and Aviation Department](https://lakshadweep.gov.in/departments/port-shipping-aviation/) and [current UT profile](https://lakshadweep.gov.in/). One district, ten inhabited islands, ten subdivisions, island-specific registration authorities, vessel/cargo handovers and differentiated listed telecom availability support one useful page rather than ten island pages.
- [x] Published one canonical `/gps-tracker/lakshadweep` guide via [PR #150](https://github.com/skdhall450-code/navii-gps-pro/pull/150), merge/production commit `56c9f5f0e8d34219fd2bdfe5573cde4f43aba207`. It uses the registry-driven India directory and sitemap; the dedicated-route guard prevents generic dynamic-page collision. No alias, island subpage, local-office/fitting, network guarantee, NAVII approval, price or unsupported device claim.
- [x] Content includes ten inhabited-island names, two vehicle-registration authority roles, separate road/sea-transfer handovers, cautious SIM verification, five visible/schema FAQ pairs, unique metadata, self-canonical, Open Graph/Twitter, WebPage/Service/FAQ/Breadcrumb schema and official source links.
- [x] Exact PR-head CI [46345308519](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46345308519) passed source SEO, lint, 147 regressions, customer QR, production build, the complete 2,042-URL rendered SEO audit and GPS/product/Home/Shop Chromium suites. Lakshadweep mobile/no-JS checks passed at 320/390px. Earlier Home browser attempts [46344246642](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46344246642) and [46344726421](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46344726421) exposed a duplicate-link strict-selector issue; final head corrected it and passed. Failures remain in Actions.
- [x] Main CI [46346412489](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46346412489) passed on exact merge SHA `56c9f5f0e8d34219fd2bdfe5573cde4f43aba207`. Vercel commit status reports deployment completed for this SHA. IndexNow [46347050242](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46347050242) verified the production commit and accepted 2,042 URLs with HTTP 200. This is not evidence of Google indexing or ranking.
- [x] Live sample: homepage and India hub were readable, as were Chandigarh, Punjab and Haryana. Direct web retrieval of Lakshadweep, Andaman, robots.txt, sitemap.xml, www host and sampled Himachal Pradesh/Delhi pages failed. This is a retrieval limitation, not proof of outage; no HTTP status is claimed for inaccessible URLs and no DNS/domain settings changed.
- [ ] Next: improve the existing Patna city guide without creating a new URL. Official Patna district records six subdivisions/23 blocks (https://patna.nic.in/subdivision-blocks/); PMAA's zoning plan lists Patna Urban, Danapur, Maner, Bihta, Naubatpur and Fatuha (https://pmaa.bihar.gov.in/zonal-development-plan); Vaishali Administration identifies Hajipur as the Vaishali district headquarters (https://vaishali.nic.in/about-district/). The current Patna city data incorrectly groups Hajipur with Patna local areas; correct that distinction, add useful route/depot planning context, preserve the existing canonical, then continue Odisha, Jharkhand and West Bengal. Keep all five northern priority locations and international expansion on hold. No tracking-panel/backend, database, service, DNS or device changes.

### Separate technical follow-ups — not part of the Lakshadweep SEO release

- Existing international routes remain configured with `internationalSeoEnabled = true`; no new international URLs were added in this batch and the shared switch was not changed. The international hold applies to further expansion, not deindexing previously approved pages.
- Live Chandigarh page retrieval displays “Call +91 77173 94007”, which is the WhatsApp channel. Owner-correct routing is calling +91 88997 29705 and WhatsApp +91 77173 94007. Draft [PR #145](https://github.com/skdhall450-code/navii-gps-pro/pull/145) already contains a channel-routing correction and its own CI passed, but it remains draft, preview/production deployment-disabled and based on an older main commit. It was not rebased, merged or deployed during this SEO run; handle it as a separate public contact-data correction after current-main reconciliation.


## 2026-11-30 Patna district-accurate city guide

- [x] Preserve the existing `/gps-tracker/patna` canonical; no new route or alias.
- [x] Correct Patna's displayed operating areas to Patliputra, Danapur, Phulwari Sharif, Bihta, Barh and Fatuha. Hajipur is removed from the Patna area list because the Vaishali district portal identifies it as Vaishali district headquarters.
- [x] Add official district context: Patna has six subdivisions and 23 blocks; PMAA's Zonal Development Plan lists separate planning zones including Patna Urban, Danapur, Maner, Bihta, Naubatpur and Fatuha. Sources: https://patna.nic.in/subdivision-blocks/ ; https://pmaa.bihar.gov.in/zonal-development-plan ; https://vaishali.nic.in/about-district/
- [x] Add depot, subdivision/block, route and stale-location dispatch planning guidance without claiming local installation, service coverage or network guarantees.
- [x] Extend the Home Chromium suite with Patna mobile/no-JS checks at 320px and 390px for canonical, district accuracy, exact area chips, schema, FAQs and Bihar navigation.
- [ ] Required CI and production publication are pending; do not claim the page is live with these changes until the PR passes and is merged.


## 10 December 2026 D6 DASH regression follow-up

The 8 December current-main workflow 48080256239 failed in the 147-test regression step, not during dependency installation or a network outage. Source SEO and lint passed; build, rendered SEO audit and browser suites were skipped because tests failed. Three stale assertions were isolated: the D6 DASH listing has a source-approved ₹3,800 GST-inclusive Product Offer on its shop-domain canonical; generic product tests incorrectly prohibited that one documented offer; round-off expectations hard-coded -₹0.20 instead of deriving the amount from the pricing calculation; and offer inventory expected 9/10 instead of the current 10 offers/11 variants. A separate branch updates only these test expectations without changing prices, UI or device behaviour. Required release gate remains source SEO, lint, regression, production build, rendered sitemap audit and all existing browser/mobile suites. Do not weaken unrelated checks or merge before the complete gate passes.


## 10 December 2026 crawl reconciliation

A fresh bounded crawl of homepage, India hub, Shop Now, G17 and BT-50 returned HTML for all five pages. Homepage and India hub have distinct page headings; G17 and BT-50 each expose a distinct title and one visible H1. The homepage showcase currently has seven cards and does not yet feature GX03/S15; these dedicated product routes remain part of open PR #153. Shop Now itemises device price/GST and each SIM/platform/shipping charge separately, then presents an order-level total. That is not the same as saying those services are included in the device price; keep the breakdown explicit. Direct retrieval of robots.txt, sitemap.xml, Patna and Chandigarh failed in this crawl and must not be reported as HTTP failures or an outage. GitHub confirms PR #152 merged 2 Dec 2026; its earlier unchecked release boxes in the progress ledger need reconciliation against exact production deployment evidence before claiming a live release.


## 11 December 2026 canonical/sitemap audit correction

- [x] Rechecked main `1818bc91f888c5b30b947d6af1767751d17c6f34`, all open PRs, route registry, sitemap generator and this ledger. Only PR #157 is currently open; its D6 regression-test correction was not enough to pass the rendered whole-site audit.
- [x] Exact PR #157 run [48462796846](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/48462796846): dependency installation, SEO source checks, lint, 147 regression tests, QR verification, production build and GPS Chromium suites all passed. The rendered audit then failed on five findings: `/shop-now` canonical and Open Graph point to `https://shop.naviigps.com/` while sitemap listed the naviigps.com route; D6 DASH title repeated the brand suffix; D6 canonical and Open Graph point to the shop subdomain while sitemap listed the naviigps.com route. Product/Home/Shop browser suites were skipped after this audit failure. This is a real generated-metadata/sitemap mismatch, not a network failure.
- [x] Started a focused follow-up branch from exact PR #157 head. It removes the cross-domain-canonical Shop Now route and D6 DASH route from the naviigps.com sitemap (the shop-domain canonicals remain authoritative), removes the duplicated D6 title brand so the shared title template adds it once, and makes the D6 ItemPage schema use the same absolute shop-domain URL as its canonical. Existing product routes, prices, route registry and international setting are unchanged.
- [ ] Exact-head source SEO, lint, all regressions, production build, rendered whole-site audit and every Chromium/browser/mobile suite must pass before merge. Do not submit IndexNow or claim publication before exact production deployment verification.
- [ ] Next geographic work remains substantive improvements to existing Odisha/Bhubaneswar, Jharkhand/Ranchi and West Bengal/Kolkata pages; preserve Chandigarh, Dera Bassi, Mohali, Zirakpur and Kharar priorities. International expansion stays on hold; do not change existing published international route configuration.


## 12 December 2026 – current PR #158 browser gate

The exact PR #158 workflow [48699509791](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/48699509791) passed source SEO, lint, 147 regressions, QR verification, production build, GPS browser suites and rendered SEO audit. It then failed in `test/browser/product-showcase.mjs:32` because the current product catalogue renders eight cards while the test expected seven. The homepage featured section is a separate seven-card section; its count assertion remains seven. Corrected only the catalogue assertion to eight on the original PR branch. Full exact-head CI, rendered audit and all browser/mobile suites remain mandatory before merge. Do not weaken checks, merge the test-only PR separately, or merge unrelated drafts.

Live crawl on 12 December: homepage and India hub readable; homepage seven featured cards, Products catalogue eight cards, Shop Now shows separately itemised device/GST/SIM/platform/shipping lines plus a final order-level payable. The homepage Sales label still displays the WhatsApp number although the correct Sales/call number is +91 88997 29705; WhatsApp remains +91 77173 94007. robots.txt, sitemap.xml and sampled Odisha/Jharkhand/West Bengal pages were not retrievable in this web session; no outage or HTTP failure is inferred. Next content batch is a substantive improvement to the existing Odisha guide, preserving its canonical, followed by existing Jharkhand and West Bengal guides. No GSC Wizard, international expansion, backend/panel/database/device changes.


## 17 December 2026 – Kolkata local guide editorial rule

- Keep the existing `/gps-tracker/kolkata` canonical route; do not create separate URLs for municipal wards or adjacent metropolitan jurisdictions.
- Keep the city locality list inside Kolkata Municipal Corporation context. KMC's published basic statistics identify 16 boroughs and 144 wards; its official borough data is suitable for municipal-area planning references: https://www.kmcgov.in/KMCPortal/jsp/BasicStatistics.jsp and https://www.kmcgov.in/KMCPortal/jsp/BPLHome.jsp .
- Treat Dankuni, Haldia and Kalyani as regional corridor destinations, not Kolkata neighbourhoods. West Bengal's official corridor portal lists Dankuni–Haldia and Dankuni–Kalyani corridors: https://corridor.wbidc.com/ . Use these only to explain route/dispatch planning, never as proof of local installation or office coverage.
- Validate the existing rendered city route for unique metadata, self-canonical, one H1, Service/FAQ schema parity, sitemap inclusion and links from both West Bengal and regional hubs after build. No additional page is justified by this editorial correction.


## 18 December 2026 — production and backlog reconciliation

- [x] Re-read current main, open SEO PRs, route registry, generated sitemap/robots sources and both durable ledgers. Current main is `1667832b828c931c9aceee783bc5de31d5a37db6`. Main commit includes the substantive Bhubaneswar and Ranchi city-record improvements; the existing routes remain `/gps-tracker/bhubaneswar` and `/gps-tracker/ranchi`.
- [x] PR #162 is merged as `34e277cafd6b0081ed878ef6cf1c50e57d054074`. Its Kolkata municipal/corridor editorial correction is in source, but a fresh live HTML open of `/gps-tracker/kolkata` still returned the older New Town/Salt Lake/Howrah/Dankuni/Haldia content. Treat this as a production-render/cache discrepancy to recheck against the deployed commit; do not claim the new Kolkata text is live solely from the merge.
- [x] Current-main workflow [50057592539](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/50057592539) passed every stage: dependency install, SEO source validation, lint, 147 regressions, QR validation, production build, rendered SEO audit and GPS/product/Home/Shop browser suites. Vercel status for exact main SHA `1667832b828c931c9aceee783bc5de31d5a37db6` is success (deployment completed).
- [x] IndexNow workflow [50058697647](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/50058697647) verified the same production commit and accepted 2,041 sitemap URLs with HTTP 200. This is submission acknowledgement only, not Google indexing/ranking evidence.
- [x] PR #161 is closed without merge. Its proposed homepage trust-claim removal, public calling-number correction and Shop Now disclosure are not part of the current main commit. Do not say they are published. Recreate a focused current-main correction after separate review; do not reopen the closed PR automatically.
- [x] PR #159's Bhubaneswar and Ranchi source changes are already in current main commit `1667832b828c931c9aceee783bc5de31d5a37db6` (commit diff changes those two records). The public Ranchi and Bhubaneswar HTML opens show the updated industrial-estate planning text. Its remaining open branch overlaps these code changes and is stale/conflicted; treat the PR as superseded by main and do not merge duplicate changes.
- [x] PR #160 exact workflow [49458316638](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/49458316638): SEO source, lint, 147 regressions, production build and GPS browser suites passed; rendered SEO audit failed on cross-domain Shop Now canonical/OG and D6 title/canonical findings now corrected by main PR #158, plus duplicate keywords on the existing Mohali district/city URL. Fix the remaining Mohali keyword duplication on its existing route before reconsidering PR #160; no new sector/phase doorway pages.
- [x] Live HTML checked 18 Dec: homepage, India hub, Kolkata, Ranchi, Bhubaneswar, Chandigarh, Shop Now, G17 and Contact. Homepage still displays 25K+, 500+, 98%, 10K+ and 100+ claims plus Made in India/AIS-140/ISO badges; Sales label incorrectly shows WhatsApp +91 77173 94007. Contact page correctly shows Sales/calling +91 88997 29705 and WhatsApp +91 77173 94007. Shop Now still says GPS/OBD/AIS offers include SIM/platform charges and shows combined totals; this remains an explicit public-content mismatch.
- [x] Product live sample: G17 device page retains its existing canonical and visible GT06-compatible/wired details. Shop Now still displays G17 ₹1,200, BT-50 ₹1,200, GX03 ₹1,500 and S15 ₹3,000 before GST, but also shows SIM, platform, shipping and final aggregate payable. Keep these device prices unchanged; the disclosure and combined totals need a focused owner-approved product PR before release. GX03/S15 product details are still part of open PR #153.
- [ ] Next ordered batch: (1) repair PR #160's existing Mohali duplicate-keyword data and reconcile it with current main; (2) product promotion/pricing disclosure from PR #153, including GST and extras separately and no combined total per the owner-approved product brief; (3) focused homepage/contact trust and channel correction replacing closed PR #161 only after exact current-main diff review; (4) preserve Chandigarh, Dera Bassi, Mohali, Zirakpur, Kharar and existing Punjab/Himachal/Haryana/Delhi coverage.
- [ ] Direct robots.txt and sitemap.xml retrieval was not available through the web crawl in this run; their source files are `app/robots.ts` and `app/sitemap.ts`. Do not infer an outage or invent HTTP status. Re-run exact live sitemap/robots verification after the next production deployment.
- [x] All 36 state/UT hubs remain represented in the repository inventory; locality depth remains partial. No international URLs were added and the existing international configuration was not changed. GSC Wizard not used. No backend, tracking panel, database, services, DNS or device settings changed.


## 19 December 2026 — Mohali visible locality correction

- Keep existing Mohali canonical. Render GMADA sectors 48-C–71, 76–80, IT City 82-A/83-A and 101-A, sectors 88–89, Aerocity/airport approach, Ecocity phases and Medicity planned area as visible planning references, not NAVII service locations. Official references: https://sasnagar.nic.in/subdivisions-blocks/ and https://www.gmada.gov.in/sites/default/files/2026-03/New%20Doc%2003-10-2026%2009.55.pdf . Do not add area keyword metadata until PR #160's duplicate keyword failure is diagnosed exactly.
- Shop Now disclosure remains a production blocker: list device and applicable GST separately from Airtel SIM, software/platform and shipping/handling; remove wording that says those extras are included in GPS/OBD/AIS offers. Preserve approved device prices and do not show combined totals as device prices.
- PR #160 exact run 49458316638 fails only on duplicate keywords at the Mohali route after source and rendered route checks. Inspect duplicate strings before changing generation. Robots/sitemap direct retrieval failed 19 Dec via web; treat as tool retrieval limitation, not outage.


## 21 December 2026 run handoff

- Current main verified at `4d1fd2d9b9e1ebb87f95fd128050d1b05b6da438`. Main CI/deployment workflow [50574387846](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/50574387846) and IndexNow workflow [50575074597](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/50575074597) both completed successfully for this SHA (20 Dec 2026).
- Product batch #153 is still open on an old base; reconcile before merging. Do not overwrite source-of-truth prices or combine device, Airtel SIM, platform, shipping/handling and applicable GST into an included-price claim. Validate GX03/S15 route generation from product catalogue and avoid fabricated photos/specs.
- Tricity #160 is still open, stale and mergeable=false; prior CI evidence records Shop Now OG/canonical and D6 metadata audit failures. Fix/reconcile on current main and rerun all exact-head gates.
- AIS-140 #154 requires fresh validation and careful model/authority-specific wording.
- Contact routing inconsistency is visible in search-rendered page snippets; inspect footerData and route-level schema. Correct tel links to +91 88997 29705 and WhatsApp to +91 77173 94007 without changing unrelated app/backend flows.
- Direct robots.txt and sitemap.xml retrieval failed in the web client; repository source advertises sitemap.xml and dynamically generates product/state/city routes. Treat web retrieval failure as a tool limitation until direct HTTP/browser evidence proves a site fault.
- Next order: shared contact routing, product PR #153, Tricity #160, AIS-140 #154, then sourced East India/locality gaps. Preserve established canonical routes and keep international expansion paused (do not deindex existing approved routes).

## 22 December 2026 — product catalogue and contact-routing follow-up

- Current product catalogue source is components/products/data/productsData.ts; the homepage has a separate curated list in components/home/Products/productsData.ts; sitemap product URLs are generated from the primary product registry in app/sitemap.ts. Shop offers are independently sourced from lib/shop-offers.ts.
- GX03 and S-15 Magnetic GPS exist as priced Shop Now offers but are not currently in the primary product registry or homepage collection. Do not create a route from a guessed product slug or imagery. Reconcile PR #153 proposed registry entries against current main, retain its cautious unknown-spec wording, and add each product to all required catalogue, detail, internal-link and sitemap paths through the established data-driven route.
- Preserve device base prices before GST: G17 ₹1,200; BT-50 ₹1,200; GX03 ₹1,500; S-15 ₹3,000. Current Shop Now visible copy separately itemises device GST, Airtel SIM, platform fee and shipping/handling. Do not collapse these into the device price or describe them as included.
- Contact source mapping in components/layout/footerData.ts: Sales phone +91 88997 29705; WhatsApp +91 77173 94007. Audit route-specific CTA components and metadata because the live Chandigarh guide currently labels +91 77173 94007 as a call/Sales number while Contact shows +91 88997 29705 as Sales. Ensure tel: uses Sales and wa.me uses WhatsApp; do not alter account, service or tracking behaviour.
- Latest sampled live retrieval on 22 Dec 2026: homepage, India hub, Mohali, Dera Bassi, Zirakpur, Chandigarh, G17, BT50, product collection, Shop Now and Contact. Direct robots/sitemap retrieval and GX03/S-15 URL probes returned web-tool retrieval errors; record those as unverified, not outages or HTTP status.
- Release gate remains the complete exact-head workflow: source SEO, lint, regression, production build, full rendered sitemap audit, and mobile browser checks for homepage/product/shop/contact. After merge, verify exact production SHA, changed live URLs and IndexNow acceptance separately from Google indexing/ranking.

## AIS-140 Tricity installation pages — 24 December 2026

The four location-specific enquiry pages are generated from one curated route family at `/ais-140-gps/installation/{chandigarh|panchkula|dera-bassi|zirakpur}`. They are separate AIS-140 installation-intent pages, not alternate URLs for the existing general GPS city guides. Keep canonical, sitemap and hub links aligned. Locality lists are planning/enquiry references only; never claim technician coverage, fixed appointment availability, certificates, authority acceptance or installation completion without deployment-specific evidence. Confirm device approval, vehicle category, backend/enlistment, accessories and applicable authority requirements for each enquiry. The root title template appends `NAVII GPS INDIA`; page metadata must not append a second NAVII brand suffix. PR #170's first rendered audit found four duplicate-brand title errors; the follow-up audit must pass before merge.


## 26 December 2026 — product discovery and LGD village data gate

- Product registry reconciliation: current main already contains G17, BT50, GX03 and S15 product records and detail metadata/FAQ/schema logic. Homepage product data also includes GX03 and S15. Product sitemap entries derive from `components/products/data/productsData.ts`; do not create duplicate detail routes. Source prices in `lib/shop-offers.ts` are ₹1,200 (G17), ₹1,200 (BT-50), ₹1,500 (GX03) and ₹3,000 (S-15), all before GST. Keep device GST, Airtel SIM, software/platform and shipping/handling separate.
- Footer product navigation previously omitted the existing GX03 and S15 detail pages. PR #175 proposes direct footer links so those existing products become discoverable from every page after merge. Keep canonical URLs unchanged.
- PR #174 is a draft UI-only component for searching village, subdistrict, PIN and LGD code. Its exact-head workflow #51776634683 passed, but it has no validated dataset and is not wired into district pages. Do not present it as live village coverage or merge it as a complete dataset feature.
- Primary dataset: Ministry of Panchayati Raj, OGD “Local Government Directory (LGD) - Villages with PIN Codes” https://data.gov.in/resource/local-government-directory-lgd-villages-pin-codes (resource page last updated 1 Dec 2026; monthly dataset). Before wiring PR #174, download state-filtered Punjab/Haryana exports and validate LGD village IDs, district/subdistrict parentage and PIN code multiplicity. Retain source/update-date attribution and a clear statement that directory presence does not guarantee service or technician availability.
- Main sitemap derives product routes from the product registry. Verify the generated production sitemap and robots output with CI/browser evidence; web retrieval errors alone do not establish an outage.
- Existing international route configuration remains unchanged during the expansion hold. Do not create additional international pages.

## Public claim accuracy — 27 December 2026

- Do not describe human technical support as 24×7 unless an owner-approved, operationally evidenced support arrangement is supplied. The live Contact page publishes Monday–Saturday, 09:30 AM–06:30 PM. Keep “24×7 Monitoring” only when it describes platform monitoring, not human support.
- Do not claim “AIS-140 Certified” for the company or generic GPS devices. Applicability depends on vehicle category, exact-device approval and authority process; ask visitors to verify deployment requirements.
- Do not claim PAN-India installation as guaranteed coverage. State that availability, schedule and travel/installation charges are confirmed for each vehicle location.
- Do not promise unlimited vehicles unless the selected subscription plan explicitly supports that entitlement. Use plan/account-dependent wording.
- Re-run rendered SEO and mobile checks after shared home/about content changes; visible FAQs and JSON-LD must remain consistent.

## 29 December 2026 — About page public-claim maintenance

- Current main `9cfeda36434bdd584abafa0bb7f54efce1230322` passed post-merge workflow [#52210906550](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/52210906550). PR #177's exact-head workflow [#52211026431](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/52211026431) passed; PR #177 remains an open documentation PR pending merge/status reconciliation.
- About page audit found old public claims remaining in AboutHero, CompanyStory, WhyNavii, Certifications and directorStats after the shared home correction: 25K+ vehicles, 500+ clients, 10+ years, PAN-India support/installation, and Startup India/MSME/ISO/Make in India/GST certification badges. These claims must not be published without current documentary evidence and owner approval.
- PR #178 removes those unsupported figures and broad coverage claims, replaces certification badges with practical company/deployment verification guidance, and removes the dated timeline whose foundation and nationwide-service dates were not substantiated in the current repo. Keep support hours Mon–Sat 09:30–18:30 and keep platform monitoring distinct from human support.
- Re-run full exact-head CI including source SEO, lint, regression, build, rendered sitemap/SEO audit and mobile About browser checks. After merge, verify About visible text, structured data, canonical, production SHA and deployment.
- Product prices remain G17 ₹1,200, BT-50 ₹1,200, GX03 ₹1,500 and S15 ₹3,000 before GST. Keep device GST, Airtel SIM, GPS platform and shipping/handling separately itemised. Never call extras included in the device price.
- PR #160 is stale/non-mergeable and its prior workflow [#49458316638](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/49458316638) failed a duplicate-keyword assertion on Mohali. Reconcile its useful locality coverage onto current main only after inspecting exact duplicate strings and preserving existing canonical routes.
- PR #174's component-only workflow [#52250614492](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/52250614492) passed, but the PR has no verified LGD dataset and no live district-page integration. Obtain Punjab/Haryana LGD exports, validate unique LGD IDs and district/subdistrict/PIN relationships, then wire data with attribution and tests.
- International expansion hold means no new international routes/content. Preserve existing approved routes and the current shared switch; do not deindex existing pages.


## 30 December 2026 — About public-claim correction release gate

- PR #178 merged as `168889574645e0a4e16c9a1c0508d736bf2bb9a4` after exact-head workflow [#52440394527](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/52440394527) completed successfully. All 22 workflow steps passed, including SEO source checks, lint, regressions, production build, rendered SEO audit and GPS/product/Home/Shop browser checks.
- Removed About page numeric fleet/client/experience claims, unverified certification/initiative badges, broad nationwide support promises and the dated company timeline. Preserve the About title, description, self-canonical, leadership content and accurate product/service descriptions.
- Exact production deployment `dpl_DQUT5HQYj47vyjwF6iDH1Mfr9FEw` for SHA `168889574645e0a4e16c9a1c0508d736bf2bb9a4` was BUILDING at 30 Dec 08:14 IST. Production release is not complete until READY and live /about HTML confirms the updated copy.
- A fresh web open still returned the old About HTML while deployment was BUILDING; treat as pre-deployment/crawl caching, not a confirmed release failure. Direct robots.txt/sitemap.xml web retrieval failed; do not infer 404 or outage.
- PR #177 is stale/non-mergeable after PR #178 updated the same two docs. Do not merge stale documentation branches; use current-main based follow-up only.
- PR #160's older full audit [#49458316638](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/49458316638) had duplicate-keyword failure on the existing Mohali route. Before porting any locality data, inspect exact duplicates and retain the established canonical route; never create sector/phase doorway pages.
- Existing product canonical routes and source-of-truth prices remain unchanged: G17 ₹1,200, BT-50 ₹1,200, GX03 ₹1,500 and S15 ₹3,000 before GST. Keep device GST, Airtel SIM, software/platform and shipping/handling as separate charges.
- Next gates: (1) verify exact production deployment and About copy; (2) reconcile useful PR #160 locality content with duplicate-keyword correction and exact-head CI; (3) validate official LGD Punjab/Haryana exports before wiring PR #174; (4) deepen existing Odisha, Jharkhand, West Bengal and Bihar guides.
- International expansion remains on hold; preserve already-approved routes and current switch. No GSC Wizard, backend, tracking panel, database, service or device settings changes.


## 1 January 2027 — verification notes and continuation gates

- The current About source and a fresh 1 Jan search crawl show corrected public-facing wording: published human-support hours, location-based installation planning and quotation-led compliance checks. A separate web-open result still served a 3-week-old legacy rendering. Treat this as crawler-cache disagreement until a successful direct production/browser fetch confirms the exact deployment; do not describe it as a confirmed site outage or as byte-level production verification.
- The Products search result still contains legacy aggregate claims in a 3-month-old crawl, but current main's `components/products/hero/ProductHero.tsx` derives the featured count from the live product registry and has no 20+/500+/25K+/24×7 counters. Verify fresh rendered HTML before changing source; stale snippets alone are not a code defect.
- Current homepage search crawl shows the existing GX03 and S15 entries and directs buyers to confirm protocol/power/runtime/charging/platform compatibility for the exact supplied hardware. Keep these careful confirmation statements; do not add guessed specifications or images.
- Current Shop Now crawl shows G17 ₹1,200, BT-50 ₹1,200, GX03 ₹1,500 and S-15 ₹3,000 device prices before GST, with device GST, Airtel SIM, software platform and shipping/handling itemised separately. Installation is not included. Keep the product registry and Shop Now offer source synchronized; never describe these extras as included in the device price.
- The 1 Jan GitHub Actions recheck found main validation runs #52665232611 and #52665308910 failing before any job steps were recorded (runner_id 0 / no step list). Treat as infrastructure/runner startup failure pending a successful rerun, not as evidence of a source regression. IndexNow runs #52665326705 and #52665397296 are skipped; no acceptance acknowledgement is recorded for this release.
- Live robots.txt and sitemap.xml could not be retrieved through the available web/container path. Do not assign an HTTP status or call this an outage. The current source still declares the canonical sitemap and public crawl rules.
- Next sequence: reconcile stale Tricity PR #160 without duplicate keywords or alternative URLs; validate Punjab/Haryana LGD export before integrating village records; then improve Odisha, Jharkhand, West Bengal and Bihar existing guides. Require exact-head source SEO, lint, regression, build and rendered browser checks before merge.
