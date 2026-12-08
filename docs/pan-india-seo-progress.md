# Pan-India SEO coverage and continuation

Updated 30 November 2026. This inventory expands the earlier northern-city programme; it is not a claim of full locality coverage, local offices, installation availability, Google indexing or rankings.

International scope clarification: current main retains the previously approved `internationalSeoEnabled = true` setting, so already-published international routes remain in the existing robots/sitemap configuration. This batch added no international pages and did not change that switch. The hold applies to further international expansion, not deindexing existing approved routes.

## Baseline and counting method

Original 24 November baseline: main a7fd38241814ac80c81c1c71da3ea9e1364168f4, 31 state/UT hubs and 2,037 unique site URLs. Current main after PR #150: 56c9f5f0e8d34219fd2bdfe5573cde4f43aba207, with 36 state/UT hubs (28 states and eight UTs) and 2,042 unique public URLs. PR #150 added the 36th and final missing UT hub. Exact-head CI run 46345308519 and main CI run 46346412489 both passed the rendered audit for all 2,042 public URLs. Vercel reports the exact main commit deployed successfully, and IndexNow run 46347050242 accepted the 2,042-URL production sitemap with HTTP 200. These are deployment and submission checks, not proof of Google indexing or ranking. Current web retrieval can read the homepage and India hub and sampled Chandigarh, Punjab and Haryana pages. Direct retrieval of the Lakshadweep and Andaman pages, robots.txt, sitemap.xml, www host and sampled Himachal Pradesh/Delhi pages failed; do not infer an outage or claim unobserved HTTP statuses.

Scoped children counts URLs beneath each hub path, excluding that hub. Flat city counts deduplicated published entries from `priorityCities` and `westIndiaCities` for that state; they do not measure all cities or verify every child page's content quality. Zero means no routes in that category, not no content: some districts have sections on the state page. Preserve established routes and anchors, including the Punjab priority-town routes.

Eight UT names cross-checked against the Ministry of Home Affairs directory on 24 November 2026: https://www.mha.gov.in/union-territories-divisions . Five were missing at the original baseline. Puducherry (#146), Jammu and Kashmir (#147), Ladakh (#148), Andaman and Nicobar (#149) and Lakshadweep (#150) are all published. The eight-UT hub inventory is complete; locality depth remains partial and must be improved only where useful.

## Existing guide inventory

| State / UT | Existing hub | Scoped children | Flat city guides | Next action |
| --- | --- | ---: | ---: | --- |
| Andaman and Nicobar Islands | [/gps-tracker/andaman-and-nicobar-islands](https://naviigps.com/gps-tracker/andaman-and-nicobar-islands) | 0 | 0 | Published 29 Nov via PR #149; three-district island-aware guide |
| Andhra Pradesh | [/gps-tracker/andhra-pradesh](https://naviigps.com/gps-tracker/andhra-pradesh) | 84 | 1 | Review substantive state/city gaps; preserve URLs |
| Arunachal Pradesh | [/gps-tracker/arunachal-pradesh](https://naviigps.com/gps-tracker/arunachal-pradesh) | 0 | 1 | Review substantive state/city gaps; preserve URLs |
| Assam | [/gps-tracker/assam](https://naviigps.com/gps-tracker/assam) | 0 | 4 | Review substantive state/city gaps; preserve URLs |
| Bihar | [/gps-tracker/bihar](https://naviigps.com/gps-tracker/bihar) | 0 | 1 | Patna city guide district-accuracy improvement in review; preserve canonical |
| Chandigarh | [/gps-tracker/chandigarh](https://naviigps.com/gps-tracker/chandigarh) | 0 | 0 | Review substantive state/city gaps; preserve URLs |
| Chhattisgarh | [/gps-tracker/chhattisgarh](https://naviigps.com/gps-tracker/chhattisgarh) | 99 | 0 | Review substantive state/city gaps; preserve URLs |
| Dadra and Nagar Haveli and Daman and Diu | [/gps-tracker/dadra-nagar-haveli-daman-diu](https://naviigps.com/gps-tracker/dadra-nagar-haveli-daman-diu) | 0 | 4 | Review substantive state/city gaps; preserve URLs |
| Delhi | [/gps-tracker/delhi](https://naviigps.com/gps-tracker/delhi) | 74 | 1 | Review existing locality guides; preserve canonical routes |
| Goa | [/gps-tracker/goa](https://naviigps.com/gps-tracker/goa) | 0 | 14 | Review substantive state/city gaps; preserve URLs |
| Gujarat | [/gps-tracker/gujarat](https://naviigps.com/gps-tracker/gujarat) | 102 | 25 | Review substantive state/city gaps; preserve URLs |
| Haryana | [/gps-tracker/haryana](https://naviigps.com/gps-tracker/haryana) | 98 | 1 | Review substantive state/city gaps; preserve URLs |
| Jammu and Kashmir | [/gps-tracker/jammu-and-kashmir](https://naviigps.com/gps-tracker/jammu-and-kashmir) | 0 | 0 | Published 28 Nov via PR #147; two-division guide for 20 districts |
| Himachal Pradesh | [/gps-tracker/himachal-pradesh](https://naviigps.com/gps-tracker/himachal-pradesh) | 4 | 0 | Review substantive state/city gaps; preserve URLs |
| Jharkhand | [/gps-tracker/jharkhand](https://naviigps.com/gps-tracker/jharkhand) | 0 | 1 | Priority: deepen existing state/city guidance |
| Ladakh | [/gps-tracker/ladakh](https://naviigps.com/gps-tracker/ladakh) | 0 | 0 | Published 28 Nov via PR #148; eight-district UT guide |
| Lakshadweep | [/gps-tracker/lakshadweep](https://naviigps.com/gps-tracker/lakshadweep) | 0 | 0 | Published 30 Nov via PR #150; one district, ten inhabited islands, island-specific registration and maritime handovers |
| Karnataka | [/gps-tracker/karnataka](https://naviigps.com/gps-tracker/karnataka) | 93 | 1 | Review substantive state/city gaps; preserve URLs |
| Kerala | [/gps-tracker/kerala](https://naviigps.com/gps-tracker/kerala) | 42 | 1 | Review substantive state/city gaps; preserve URLs |
| Madhya Pradesh | [/gps-tracker/madhya-pradesh](https://naviigps.com/gps-tracker/madhya-pradesh) | 165 | 0 | Review substantive state/city gaps; preserve URLs |
| Maharashtra | [/gps-tracker/maharashtra](https://naviigps.com/gps-tracker/maharashtra) | 108 | 35 | Review substantive state/city gaps; preserve URLs |
| Manipur | [/gps-tracker/manipur](https://naviigps.com/gps-tracker/manipur) | 0 | 1 | Review substantive state/city gaps; preserve URLs |
| Meghalaya | [/gps-tracker/meghalaya](https://naviigps.com/gps-tracker/meghalaya) | 0 | 2 | Review substantive state/city gaps; preserve URLs |
| Mizoram | [/gps-tracker/mizoram](https://naviigps.com/gps-tracker/mizoram) | 0 | 2 | Review substantive state/city gaps; preserve URLs |
| Nagaland | [/gps-tracker/nagaland](https://naviigps.com/gps-tracker/nagaland) | 0 | 2 | Review substantive state/city gaps; preserve URLs |
| Odisha | [/gps-tracker/odisha](https://naviigps.com/gps-tracker/odisha) | 0 | 1 | Priority: deepen existing state/city guidance |
| Puducherry | [/gps-tracker/puducherry](https://naviigps.com/gps-tracker/puducherry) | 0 | 0 | Published 28 Nov via PR #146; four-region UT guide |
| Punjab | [/gps-tracker/punjab](https://naviigps.com/gps-tracker/punjab) | 107 | 0 | Review substantive state/city gaps; preserve URLs |
| Rajasthan | [/gps-tracker/rajasthan](https://naviigps.com/gps-tracker/rajasthan) | 123 | 22 | Review substantive state/city gaps; preserve URLs |
| Sikkim | [/gps-tracker/sikkim](https://naviigps.com/gps-tracker/sikkim) | 0 | 2 | Review substantive state/city gaps; preserve URLs |
| Tamil Nadu | [/gps-tracker/tamil-nadu](https://naviigps.com/gps-tracker/tamil-nadu) | 114 | 2 | Review substantive state/city gaps; preserve URLs |
| Telangana | [/gps-tracker/telangana](https://naviigps.com/gps-tracker/telangana) | 99 | 1 | Review substantive state/city gaps; preserve URLs |
| Tripura | [/gps-tracker/tripura](https://naviigps.com/gps-tracker/tripura) | 0 | 2 | Review substantive state/city gaps; preserve URLs |
| Uttar Pradesh | [/gps-tracker/uttar-pradesh](https://naviigps.com/gps-tracker/uttar-pradesh) | 225 | 1 | Review substantive state/city gaps; preserve URLs |
| Uttarakhand | [/gps-tracker/uttarakhand](https://naviigps.com/gps-tracker/uttarakhand) | 0 | 0 | Review substantive state/city gaps; preserve URLs |
| West Bengal | [/gps-tracker/west-bengal](https://naviigps.com/gps-tracker/west-bengal) | 0 | 2 | Priority: deepen existing state/city guidance |

## Missing UT backlog

| UT | Status | Next research / action |
| --- | --- | --- |
| Puducherry | Published 28 Nov 2026 via PR #146 | One canonical four-region guide; no Pondicherry alias |
| Jammu and Kashmir | Published 28 Nov 2026 via PR #147 | One two-division guide covering 20 districts |
| Ladakh | Published 28 Nov 2026 via PR #148 | One guide covering eight notified districts |
| Andaman and Nicobar Islands | Published 29 Nov 2026 via PR #149 | One canonical three-district guide; distinguish road-connected Andaman routes from maritime Nicobar handovers |
| Lakshadweep | Published 30 Nov 2026 via PR #150 | One canonical guide for the uni-district UT and ten inhabited islands; no island aliases or subpages |

## Active batch: national discovery and rollout planning

- [x] Preserve `/gps-tracker-india`, title, H1 and canonical; no alternate URLs or sitemap additions.
- [x] Add North, East and Central region sections to the existing South, West and Northeast navigation. Regional groupings are editorial browsing categories, not a new administrative classification.
- [x] Add three practical multi-base rollout steps: vehicle inventory, location-specific quotations and dispatch-team handover/connectivity pilots.
- [x] Add two FAQs to the four existing answers; use the same six records for visible content and FAQ schema. Add an ItemList of the actual 31 linked state/UT guides.
- [x] Update shared page/social/CollectionPage description; retain contact paths and all existing regional/city links.
- [x] Record complete state/UT hub inventory and explicit missing coverage above. No new office, fitting coverage, price, device capability or guaranteed live reporting claim.
- [x] Published via PR #144, merge `51b6981c6a6cbd9d4e6d56bea24155af47ea93cb`. PR CI 45315657632 and main CI 45316995480 passed 141 tests, lint/build, all 2,037 rendered URLs and browser suites. Exact live commit, six regional targets, three rollout sections, six visible/schema FAQ pairs, 31 ItemList destinations and unchanged sitemap verified. Browser India -> East India -> Bihar -> India journey passed. IndexNow 45317824546 accepted 2,037 URLs (HTTP 200); Google indexing/ranking unverified.

## Ordered continuation

1. Resume any unfinished national-discovery batch before adding another route. Read its PR evidence and current main first.
2. Shared buyer-information PR #108 and Delhi locality PR #139 are published (evidence below). Do not merge combined review branch #142 or unrelated panel/shop work without inspecting its scope and exact base.
3. Andaman and Nicobar PR #149 is published and its exact main CI, Vercel commit status and IndexNow acknowledgement are verified below.
4. Complete the substantive Lakshadweep guide candidate only after exact-head source SEO, lint, regression, build, rendered audit and mobile/no-JS browser checks pass. One district and ten inhabited islands do not justify ten separate URLs.
5. Improve existing Bihar, Odisha, West Bengal and Jharkhand guides in small locally distinct batches, then fill useful gaps in other state/city hierarchies. Continue Chandigarh, Dera Bassi, Mohali, Zirakpur and Kharar maintenance and existing Punjab/Haryana/Himachal/Delhi locality improvements. Route counts alone are not completion criteria.

For every batch record changed canonical URLs, source dates, tests, merge SHA, exact deployed SHA and live checks. IndexNow acceptance is submission evidence only. Google indexing and rankings remain unverified without direct evidence. Use no GSC Wizard. Never alter tracking-panel/backend behaviour as part of this programme.

## 24 November 2026 shared buyer-information continuation

- [x] Resume existing PR #108, rather than reimplementing its public SEO fixes. Inspect current main 51b6981, open SEO drafts, existing route/sitemap inventory and prior publication evidence.
- [x] Preserve all current main changes and both panel deployment guards; retain the exact SEO draft's preview-disable entry. Resolve only the two overlapping deployment-map/test conflicts.
- [x] Contact: all four qualified answers in initial HTML with native disclosure controls. Products: existing specifications rendered as server definition lists and descriptive Product schema, without prices/offers/ratings. School-bus software route: distinct software-evaluation heading and qualified parent-access wording; both established canonicals retained.
- [x] PR #108 published 24 November: merge `816e77570f2980fbc21e239fab3db4b38c3f6f93`; PR CI 45360016920 and main CI 45360998315 passed all 147 regressions, source SEO/lint/QR/build, 2,037 rendered URLs and browser suites. Exact production commit, Contact initial HTML/native disclosures, seven product specification/schema pairs and both school-bus routes verified. National hub regression passed. IndexNow 45361863485 accepted 2,037 URLs (HTTP 200). Google indexing/ranking unverified.
- [x] PR #139 is published and verified on 25 November; exact merge `2eb3bd6f97f00cafb5131b67ffd60a8179abc8cf`. See the release evidence below. Do not merge combined review PR #142 as a substitute.
- [x] Published the Puducherry four-region guide via PR #146 on 28 November; see the release evidence below.
- [x] Later release entries below reconcile Jammu and Kashmir, Ladakh and Andaman and Nicobar Islands as published; Lakshadweep is the final missing UT candidate.

## 25 November 2026 Janakpuri / Vikaspuri release continuation

- [x] Current main `816e77570f2980fbc21e239fab3db4b38c3f6f93`, open PRs, route inventory, sitemap, maintenance ledger and original #139 inspected. #144/#108 already published; do not recreate either or merge combined review #142.
- [x] Resume original #139 branch on current main without conflicts, preserving all current source changes and deployment guards. Current user authorization permits routine SEO release after required checks; it supersedes the original draft's dated review-only instruction for this batch.
- [x] Preserve `/gps-tracker/delhi/west/janakpuri` and `/gps-tracker/delhi/west/vikaspuri`. Janakpuri adds acknowledged courier/vehicle custody changes; Vikaspuri adds coordinator-approved pickup changes and confirmation to the group. Four authored sections and six total visible/schema FAQ pairs per page; updated descriptions flow through existing metadata/schema. No new URLs, sitemap dates or local coverage claims.
- [x] Existing DDA geography corroborated 25 November using official FAQ and play-field search results: https://www.dda.gov.in/faq-1 and https://dda.gov.in/index.php/play-fields . Direct fetches returned gateway/timeout errors; these are source-retrieval limitations, not NAVII outages. Use stable destination context only, no availability/access assertion.
- [x] Local source SEO, lint and 147 regression tests pass. Added hosted mobile checks for both existing guides at 320/390px with/without JavaScript: readable planning/FAQ content, visible/schema parity, horizontal overflow and sibling/district navigation. Local Chromium download blocked by CDN HTTP 403; hosted browser checks remain required, not waived.
- [x] Pre-release live check: exact main commit 816e775 confirmed; homepage, India hub, West Delhi parent, both changed guides, all five priority locations, Kangra, Ambala Cantt and Bihar returned HTTP 200 with unique sampled titles/descriptions/H1, self-canonicals, indexability, matching visible/schema FAQs, mobile viewport metadata and sitemap entries. Robots permits public guides; sitemap has 2,037 unique URLs. Both Delhi pages still have five FAQ pairs before release, as expected. Internal parent links and district discovery verified. Mobile interaction is a separate hosted gate below.
- [x] Published 25 November via PR #139; merge and production commit `2eb3bd6f97f00cafb5131b67ffd60a8179abc8cf`. Janakpuri and Vikaspuri live pages, canonical metadata, six visible/schema FAQs each, parent/sibling navigation, 2,037-URL sitemap, exact deployment SHA and mobile/no-JavaScript hosted browser checks verified. PR CI 45535253385, main CI 45536061902 and IndexNow 45536728011 passed; IndexNow accepted 2,037 URLs (HTTP 200). Google indexing/ranking remains unverified. See PR #139 for complete evidence and source limitations.
- [x] Reconciled the original Delhi locality release hold; no duplicate city routes or alternate URLs were created.
- [x] Published the first missing-UT guide, Puducherry, through PR #146; one canonical four-region page only. International expansion stays on hold; all state/UT locality coverage remains partial.
- [x] Later release entries below reconcile the remaining published UT hubs; Lakshadweep is the final missing UT candidate.


## 28 November 2026 Puducherry four-region release

- [x] Resumed the existing Puducherry review branch after checking current main `2eb3bd6f97f00cafb5131b67ffd60a8179abc8cf`, open SEO PRs, route registries, sitemap and both maintenance guides. Confirmed no existing Puducherry/Pondicherry city or state route alias in the route registry; combined review PR #142 and unrelated PRs were left untouched.
- [x] Published one canonical UT guide, `/gps-tracker/puducherry`, through [PR #146](https://github.com/skdhall450-code/navii-gps-pro/pull/146), merge/production commit `a9043d2656d1bf83caa4bf64bcf44a16971d6c3a`. Registry discovery and sitemap pipeline now contain the single canonical Puducherry hub. The four region sections cover Puducherry, Karaikal, Mahe and Yanam; no separate region URLs or Pondicherry alias were created.
- [x] Page includes a three-step multi-region rollout checklist, four visible/schema FAQs, unique metadata, self-canonical, WebPage/Service/BreadcrumbList schema and official geography links. It avoids local-office, fitting availability, device/network guarantee, price and customer-deployment claims.
- [x] Official sources rechecked 28 November 2026: Government of Puducherry Districts (two districts plus Mahe/Yanam administrative units) https://www.py.gov.in/districts ; Department of Rural Development District Profile (four geographically separate regions and 12 scattered Puducherry areas) https://drda.py.gov.in/district-profile ; Oulgaret Municipality https://lad.py.gov.in/node/1501 . Direct fetch of the About page timed out; no fact was inferred from the timeout.
- [x] Exact PR-head CI [46100185366](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46100185366) passed source SEO, lint, 147/147 regression tests, QR verification, production build, full 2,038-URL rendered audit and GPS/product/Home/Shop browser suites. Added Puducherry 320/390px browser coverage with JavaScript on/off verified all four regions, four visible/schema FAQs, canonical/metadata, one national-directory link, contact/coverage navigation and no horizontal overflow.
- [x] Main CI [46100692156](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46100692156) passed on the exact production merge commit. GitHub's Vercel commit status reported deployment success. [IndexNow run 46101244412](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46101244412) verified production commit `a9043d2656d1bf83caa4bf64bcf44a16971d6c3a` and accepted 2,038 URLs with HTTP 200.
- [x] Search/live retrieval tools could not directly fetch the new page, robots.txt or sitemap.xml in this run; the container's DNS resolver also failed for naviigps.com. Therefore this record does not claim a direct page HTTP 200 or Google indexing. Production deployment status and IndexNow's exact-commit/sitemap acknowledgement are verified; direct HTML inspection remains a tool/network limitation, not evidence of an outage.
- [x] Five northern priority links and existing Punjab, Himachal Pradesh, Haryana and Delhi canonical routes remain preserved. No GSC Wizard, panel/backend, database, service or device changes.
- [x] Later release entries below reconcile Jammu and Kashmir, Ladakh and Andaman and Nicobar Islands as published; current official Lakshadweep sources support a substantive single-page candidate. Keep international expansion on hold.


## 28 November 2026 Jammu and Kashmir two-division guide candidate

- [ ] Candidate branch: `seo/jammu-kashmir-ut-guide-20261128`, based on main `ed31adf853b029712180a7f31d458bcc0ce82f54`. One canonical route candidate: `/gps-tracker/jammu-and-kashmir`. No Jammu/Kashmir spelling alias, district subpages or new locality routes.
- [ ] Registry entry marks Jammu and Kashmir as a North India Union Territory. The existing state directory and sitemap pipeline derive their links from `lib/seo/indiaStates.ts`; the dedicated route is excluded from the generic state route by the existing directory-based static-param guard.
- [ ] Content is structured around two administrative divisions and their ten districts each. Jammu Division: Kathua, Jammu, Samba, Udhampur, Reasi, Rajouri, Poonch, Doda, Ramban and Kishtwar. Kashmir Division: Anantnag, Kulgam, Pulwama, Shopian, Budgam, Srinagar, Ganderbal, Bandipore, Baramulla and Kupwara.
- [ ] Official geography checked 28 November 2026: J&K General Administration Department district directory https://jkgad.nic.in/En/Useful_Links.aspx ; Government district portal https://jammukashmir.s3waas.gov.in/ ; Divisional Commissioner Jammu https://divcomjammu.gov.in/ ; Divisional Commissioner Kashmir https://divcomkashmir.jk.gov.in/ ; J&K CAMPA geographical profile, printed pp. 6–7, https://www.campa.jk.gov.in/home/viewfile/report_pdfJK_Campa3431710156930.pdf . The GAD/district portal and divisional pages were checked against the older CAMPA division-wise listing; current district spellings follow the government portal. The CAMPA report's older context is used only for the division/district grouping, not for current road, climate, service or access claims.
- [ ] Page candidate includes unique metadata, self-canonical, Open Graph/Twitter, WebPage/Service/FAQ/Breadcrumb JSON-LD, four visible/schema FAQs, district-based operational planning, contact/India-directory navigation and links to existing Punjab, Himachal Pradesh and Chandigarh guides. It does not claim local NAVII offices, fitting availability, continuous network coverage, device capabilities, prices or guarantees.
- [ ] Added hosted Home browser acceptance at 320/390px with JavaScript on/off: both divisions and all 20 districts, four visible/schema FAQ pairs, metadata/canonical, national North India directory discovery, contact/coverage navigation and no horizontal overflow. Added the new review branch to the existing Vercel preview-disable guard and its regression assertion; all CI checks remain enabled.
- [ ] Await PR CI, full source SEO/lint/build/147+ regression suite, 2,039+ rendered URL audit, hosted browser checks, merge, exact production deployment verification, live page/sitemap checks and IndexNow acknowledgement. Do not claim Google indexing or rankings from IndexNow acceptance.
- [ ] International expansion remains on hold. Preserve the five northern priority locations and all existing Punjab, Himachal Pradesh, Haryana and Delhi canonical routes. Next missing UTs after this batch: Ladakh, then Andaman and Nicobar Islands; assess Lakshadweep only for substantive fleet intent.


## 28 November 2026 Jammu and Kashmir two-division release

- [x] Published via PR #147, exact merge and production commit `be4183d8381e25123611a639804a6eeec6980906`, one canonical route `/gps-tracker/jammu-and-kashmir`.
- [x] PR CI [46102466858](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46102466858) passed source SEO, lint, 147 regression tests, customer QR, production build, 2,039-URL rendered audit and all browser suites. The dedicated mobile/no-JS journey checked both divisions, all 20 districts, four visible/schema FAQs, metadata, directory discovery and no overflow at 320/390px.
- [x] Main CI [46103014527](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46103014527) passed. Vercel commit status for the exact merge SHA was success. IndexNow [46103644362](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46103644362) accepted the exact production sitemap of 2,039 URLs. This is submission acknowledgement only; Google indexing/ranking remains unverified.
- [x] Direct live page/robots/sitemap fetch was unavailable; no direct page HTTP 200 or Google indexing is claimed. No www/DNS settings changed.
- [x] Ladakh's eight-district guide is published through PR #148; see the 29 November Andaman continuation and the Ladakh evidence above. Preserve all five northern priority locations; no panel/backend/database/service changes.


## 28 November 2026 Ladakh and Andaman & Nicobar continuation

- [x] Ladakh PR #148 merged as `3304778b81452a86747d6c00e916a46528c0082b`; exact PR-head CI `46117720945` passed. Vercel production deployment for this SHA was observed in BUILDING state; do not claim READY until separately verified.
- [x] Researched Andaman & Nicobar using UT Administration, district administration, State Transport Authority and the official VLT & EAS portal. Three districts: South Andaman, North & Middle Andaman and Nicobar.
- [x] Research distinguishes road-connected Andaman districts from Nicobar's separate islands and maritime-only connections. Official STA minutes describe island-specific commercial permits; the page avoids treating the UT as one continuous road fleet.
- [x] Candidate page `/gps-tracker/andaman-and-nicobar-islands` created on branch `seo/andaman-nicobar-island-fleet-guide-20261128`, with three district cards, five visible/schema FAQs, AIS-140/VLTD qualification, official links, unique metadata, canonical, WebPage/Service/FAQ/Breadcrumb schema and national UT registry discovery.
- [x] Candidate branch is Vercel-preview-disabled with a regression assertion. Browser acceptance covers three districts/headquarters, five FAQ parity checks, metadata/canonical, directory discovery and no overflow at 320/390px with JS on/off.
- [ ] Run exact-head hosted CI, source SEO/lint/build/rendered audit and browser acceptance. Do not merge until all checks pass. Verify Ladakh production deployment READY and exact live page/sitemap separately.
- [ ] After Andaman & Nicobar, assess Lakshadweep only if official evidence supports substantive fleet intent; then improve Bihar, Odisha, Jharkhand and West Bengal guides. Preserve Chandigarh, Dera Bassi, Mohali, Zirakpur and Kharar.



## 29 November 2026 Andaman and Nicobar publication reconciliation

- [x] PR #149 merged on 29 November; exact merge and production commit 4a1fcb77df093eea1140b5974e5a82d8642f31da. Main branch now points to this verified commit.
- [x] PR-head workflow [46147466063](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46147466063) passed source SEO, lint, 147/147 regressions, QR verification, production build, the 2,041-URL rendered audit and GPS/product/Home/Shop browser suites. The A&N mobile/no-JS journey passed at 320px and 390px with all three districts, five visible/schema FAQs, canonical/metadata, directory discovery and no overflow.
- [x] The earlier exact-head rendered audit failure [46133879938](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46133879938) was a genuine missing title-brand suffix. The final head corrected it; prior failure evidence remains available.
- [x] Main CI [46217123214](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46217123214) passed every validation and browser step on the exact merge commit. GitHub's Vercel commit status was success.
- [x] IndexNow [46217618936](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46217618936) verified production commit 4a1fcb77df093eea1140b5974e5a82d8642f31da and accepted 2,041 URLs with HTTP 200. This is submission acknowledgement, not Google indexing or ranking evidence.
- [x] Official sources distinguish the three A&N districts, road-connected Andaman districts and maritime-linked Nicobar islands; the page does not claim NAVII or any NAVII device is AIS-140 enlisted or approved.
- [ ] Direct live retrieval of the A&N page, robots.txt, sitemap.xml and sampled priority routes remains unavailable through the current web fetch. The homepage and India hub are readable; this retrieval limitation is not proof of a production outage. No DNS or domain settings changed.

## 30 November 2026 Lakshadweep island-fleet guide release

- [x] Current main before this batch was 4a1fcb77df093eea1140b5974e5a82d8642f31da. Rechecked open PRs, state/UT registry, dedicated-route guard, sitemap generator, India hub, robots rules and both durable ledgers. PR #149 was already published; #145 is a separate draft public phone-routing correction and #142 remains a combined review draft. Neither was merged or changed.
- [x] Primary sources checked 30 November 2026: UT Administration's [Islands directory](https://lakshadweep.gov.in/islands/) lists the ten inhabited islands—Kavaratti, Agatti, Amini, Kadmat, Kiltan, Chetlat, Bitra, Andrott, Kalpeni and Minicoy—and separately identifies Bangaram. The [administrative setup](https://lakshadweep.gov.in/about-lakshadweep/administrative-setup/) describes one district and ten subdivisions; Bangaram is attached to Agatti subdivision. The [Road Transport Department](https://lakshadweep.gov.in/department-of-road-transport/) identifies the Motor Vehicle Inspector as Licensing Authority and Kavaratti Registration Authority, with SDOs/Deputy Collectors as ex-officio registration authorities for their respective islands.
- [x] The [Port, Shipping and Aviation Department](https://lakshadweep.gov.in/departments/port-shipping-aviation/) documents passenger, inter-island and cargo transport, supporting a distinct vehicle-versus-vessel handover workflow. The current UT profile lists BSNL across the ten inhabited islands and Airtel in Kavaratti and Agatti; copy qualifies this as a starting point and requires confirmation for the actual vehicle/SIM. These sources support a substantive single guide, not ten thin pages.
- [x] One canonical route `/gps-tracker/lakshadweep` and one `indiaStates` registry entry were added. The dedicated-route guard excludes the page from generic state rendering; sitemap and India directory discovery reuse the registry. No alternate spellings, island subpages, local-office, installation, coverage, price, device-capability or service-guarantee claims.
- [x] Page has unique title/description, self-canonical, Open Graph/Twitter, WebPage/Service/FAQ/Breadcrumb schema, five visible/schema FAQs, ten inhabited-island names, registration-authority guidance, separate sea-transfer handovers, SIM verification, official sources and internal India/A&N/contact navigation.
- [x] Preview deployment is disabled for the feature branch and covered by the existing regression guard. Browser acceptance checks ten islands, two registration-authority cards, FAQ/schema parity, metadata/canonical, national-directory discovery, related guide/contact links and no overflow at 320px/390px with JavaScript on/off.
- [x] Exact-head CI [46345308519](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46345308519) passed source SEO, lint, 147/147 regressions, QR verification, production build, the full 2,042-URL rendered SEO audit and all GPS/product/Home/Shop Chromium suites. The Lakshadweep journey passed all content, metadata and mobile/no-JS checks. The report artifact is `seo-audit-e45ab99895a6107f8445554909e585df712e1cac`.
- [x] Two earlier Home Chromium attempts [46344246642](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46344246642) and [46344726421](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46344726421) exposed a genuine strict-locator ambiguity: “Discuss Your Fleet” matched two links. The final head corrected the selector; the complete final-head Home and Shop browser suites passed. Earlier failure evidence remains in Actions.
- [x] PR #150 merged 30 November as exact main/production commit `56c9f5f0e8d34219fd2bdfe5573cde4f43aba207`. Main CI [46346412489](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46346412489) passed 147 regressions, all source/lint/build checks, the 2,042-URL audit and every Chromium suite. Vercel commit status reports deployment completed for this exact SHA.
- [x] IndexNow [46347050242](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46347050242) verified the exact production commit and accepted 2,042 URLs with HTTP 200. This is submission acknowledgement only; Google indexing and ranking remain unverified.
- [ ] Direct web retrieval of the Lakshadweep and Andaman pages, robots.txt, sitemap.xml, www host and sampled Himachal Pradesh/Delhi pages remained unavailable. Homepage, India hub, Chandigarh, Punjab and Haryana were readable. Treat failed retrieval as a tool limitation, not proof of a site outage; do not claim HTTP status for inaccessible pages. No DNS/domain settings changed.
- [ ] Next content batch: deepen the existing Patna city guide without adding a new route. Patna district's official portal lists six subdivisions and 23 blocks ([subdivision directory](https://patna.nic.in/subdivision-blocks/)); the Patna Metropolitan Area Authority lists planning zones including Patna Urban, Danapur, Maner, Bihta, Naubatpur and Fatuha ([zonal plan](https://pmaa.bihar.gov.in/zonal-development-plan)). Correct the current Patna area list so Hajipur is not presented as a Patna locality: Vaishali's official site identifies Hajipur as Vaishali district headquarters ([Vaishali district](https://vaishali.nic.in/about-district/)). Preserve `/gps-tracker/patna`, add a distinct operational planning note, then continue Odisha, Jharkhand and West Bengal. Preserve all five northern priority locations and existing northern canonicals. International expansion remains on hold.


## 2026-11-30 Patna city-guide accuracy update

- [x] Reviewed the existing canonical `/gps-tracker/patna`; no new city, district or alias URL is created.
- [x] Official Patna District portal confirms six subdivisions and 23 blocks (https://patna.nic.in/subdivision-blocks/). PMAA's published Zonal Development Plan identifies distinct planning zones including Patna Urban, Danapur, Maner, Bihta, Naubatpur and Fatuha (https://pmaa.bihar.gov.in/zonal-development-plan).
- [x] Corrected the existing area chips: removed Hajipur from Patna localities and replaced it with Barh and Fatuha. Vaishali District Administration identifies Hajipur as Vaishali district headquarters, not Patna (https://vaishali.nic.in/about-district/).
- [x] Added a local operational planning note covering depot/subdivision/block/route context, and explicitly distinguishes Hajipur as a separate cross-district operating point. No NAVII local-office, fitting, network or service-availability promise.
- [x] Added dedicated mobile/no-JS browser checks for Patna at 320px and 390px, including area labels, district-boundary wording, canonical, structured data, FAQ and Bihar navigation.
- [x] Exact-head CI, source SEO/lint/build, full rendered audit and all Chromium suites passed in run #516; PR #152 merged and production deployment reached READY (merge SHA recorded below).
- [ ] Next after Patna: assess the existing Odisha city/state content, then Jharkhand and West Bengal; do not add thin duplicate URLs. Keep all five northern priority locations and existing canonicals. International expansion remains on hold.


## 2026-12-02 Patna city guide published

- [x] PR [#152](https://github.com/skdhall450-code/navii-gps-pro/pull/152) merged after exact-head CI run [#516](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/46797400584) passed source SEO, lint, regression tests, QR verification, production build, rendered SEO audit and all Chromium suites.
- [x] Production merge commit: `fa8010196a483c0b41c25f574271960b977a01b6`. Vercel production deployment reached READY with `naviigps.com` alias attached.
- [ ] Direct live HTTP verification of the Patna URL remains unconfirmed; deployment alias/READY is not a claim of Google indexing or ranking.
- [ ] Next batch: G17, BT-50, GX03 and S15 Wireless product promotion. Keep device price separate from GST, Airtel SIM, GPS software/platform and shipping/handling charges. Do not invent GX03 protocol or S15 battery/runtime specifications; model pages should request confirmation for exact supplied units. International expansion remains on hold.


## 2026-12-03 continuation reconciliation

- [x] Re-read current main, open PRs, state/UT route inventory, sitemap-generation notes, this ledger and `docs/seo-maintenance.md`. Current main is `fa8010196a483c0b41c25f574271960b977a01b6`; PR #152 (Patna) is merged into main. Its district-accurate guide retains `/gps-tracker/patna`; the former next-step checkbox above is superseded by the merged-main evidence.
- [ ] Active next content backlog remains existing Odisha/Bhubaneswar, Jharkhand/Ranchi and West Bengal/Kolkata guides; preserve all five northern priority locations. Do not create duplicate city URLs without a reviewed gap.
- [ ] Product promotion batch is under review in PR #153: G17, BT-50, GX03 and S15 Wireless. Existing canonical G17/BT-50 URLs remain; GX03 and S15 use distinct proposed product routes because the current product registry did not contain dedicated detail records. Owner-supplied device prices remain G17 ₹1,200, BT-50 ₹1,200, GX03 ₹1,500 and S15 ₹3,000, exclusive of applicable GST. Airtel SIM, GPS software/platform and shipping/handling are separate extra line items, not included in device price. The current shop offer source lists SIM ₹45 x 12 months, platform ₹150 and shipping/handling ₹250 before GST; final quote/charges must be confirmed before payment.
- [ ] No invented GX03 protocol/power/features or S15 runtime/capacity/charging/reporting interval. Product imagery is not fabricated; missing owner images use an explicit image-available-on-request placeholder. Confirm exact supplied-unit compatibility before ordering.
- [ ] PR #153 initial hosted CI exposed a real source-of-truth mismatch: root Organization/LocalBusiness and ContactPoint JSON-LD still advertised the WhatsApp number as the telephone number. Updated all three schema telephone fields on the PR branch to owner-approved calling number +91 88997 29705; WhatsApp remains +91 77173 94007 in the enquiry configuration. New exact-head CI must pass before merge. No main change or production release from this product batch yet.
- [ ] Live crawl samples read homepage, India hub, products, Shop Now, G17 and BT-50. Search/web snapshots are temporally inconsistent: the homepage/footer and Shop Now crawl still show older contact/pricing copy while the Contact page and India hub show the corrected sales number. GX03/S15, robots and sitemap could not be retrieved in this run. Treat these as observed crawl discrepancies/retrieval limits, not proof of an origin outage; repeat against the exact production deployment after release.
- International expansion remains on hold for new work; do not change the existing approved international-indexing switch. No GSC Wizard. No backend, panel, database, GPS server, device or DNS changes.


## 2026-12-04 product SEO validation follow-up

- PR #153 remains open; exact current branch head before this follow-up was `e1bcb393596f4b1a1a93a199093524a4ed1256f2`. Its prior hosted rendered audit failed specifically because the new GX03 and S15 pages had titles that repeated the brand suffix already supplied by the root title template and had no social image when product photography was intentionally unavailable.
- Follow-up commit `fe380fac5a8bb846cb7efdeaac5b2e5f8a832af3` removes the duplicated inline brand suffix and uses the existing generic `/og-image.jpg` as social-card fallback only; no product image is fabricated. Await exact-head CI before publication.
- Keep source-of-truth device prices unchanged: G17 ₹1,200, BT-50 ₹1,200, GX03 ₹1,500, S15 ₹3,000, all exclusive of applicable GST. Airtel SIM, GPS software/platform and shipping/handling remain separate additional line items. No hardware capability claim added.
- Next: verify product-page metadata and social previews in rendered audit, product/Shop Now browser journeys and all mobile checks. PR #153 must not merge until every required check passes.


## 2026-12-05 live pricing audit and product batch correction

- [x] Directly opened production `/shop-now` and `/products` on 5 Dec 2026. The current public Shop Now still displays the older combined package model: Airtel SIM, platform and shipping lines are added into a total/final amount and described as included in the offer. This conflicts with the owner instruction that the hardware price, applicable GST, Airtel SIM, platform and shipping/handling remain distinct line items. Production catalogue still shows seven featured products and does not expose GX03/S15 cards. Treat this as a confirmed live content mismatch, not a generic search snapshot.
- [x] On PR #153, keep owner device prices unchanged (G17 ₹1,200; BT-50 ₹1,200; GX03 ₹1,500; S15 ₹3,000, all before applicable GST). Add separate reference charges to the source of truth: Airtel IoT SIM 12 months ₹540 + GST ₹97.20; NAVII GPS software/platform 12 months ₹150 + GST ₹27; shipping/handling ₹250 + GST ₹45. Do not calculate or display an aggregate order total; installation remains separately quoted. WhatsApp enquiries list the same itemized lines.
- [x] Exact-head regression failure on 4 Dec was a source-level assertion colliding with explanatory wording that said no aggregate was shown. Reworded that sentence without changing the pricing policy, then strengthened tests to assert the actual separate SIM/platform/shipping and GST amounts. Latest branch commit at this documentation update: `80cd472e7fbb547cc37f166914ea9d98c282c3f9`; its hosted CI must pass before merge.
- [ ] Product promotion is still not published. Preserve the current main and production until exact-head source SEO, lint, regressions, build, full rendered SEO audit, product/Home/Shop Chromium suites and Vercel deployment preview all pass. No production merge or IndexNow submission yet.
- [ ] Live direct opens of new GX03/S15 routes, Patna, robots.txt and sitemap.xml failed in this web session; do not infer status/outage. Existing production Shop Now and Products pages were readable. Recheck the new routes and full sitemap after the exact deployment.
- [ ] After #153 release, continue existing East India improvements (Odisha/Bhubaneswar, Jharkhand/Ranchi, West Bengal/Kolkata), while preserving Chandigarh, Dera Bassi, Mohali, Zirakpur and Kharar. International expansion remains on hold; no GSC Wizard, backend, panel, database, GPS server, device or DNS changes.


## 2026-12-06 Product SEO batch — build correction and validation handoff

- [x] Rechecked current main `fa8010196a483c0b41c25f574271960b977a01b6`, open PR #153, product route records, Shop Now route, sitemap/route registry and this ledger plus `docs/seo-maintenance.md`. PR #153 remains the only open SEO implementation batch; unrelated PR #142 and draft contact correction #145 were not merged or altered.
- [x] Live crawl on 6 December: homepage, Shop Now, G17 and BT-50 were readable. Homepage header still displays the older Sales number +91 77173 94007. Shop Now still shows old bundled service totals and a combined final payable (G17/BT-50 ₹2,525; GX03 ₹2,879; S15 ₹4,649) and says SIM/platform charges are included. Product catalogue remains seven featured products. These are confirmed stale production content observations, not inferred from a source build. India hub, robots.txt and sitemap.xml could not be retrieved in this crawl; no HTTP status/outage is inferred for them.
- [x] PR #153 exact head `f1fa6a5afff8b6f089c38f6f00b93030e93aeb4f` failed the production build: `Property 'chargePolicy' does not exist on type 'ShopOffer'` in `app/products/[slug]/page.tsx`. The ShopOffer type and current offer records intentionally no longer define chargePolicy. Fixed by deriving dashcam disclosure from the product category/slug, not by reintroducing obsolete bundle policy. Fix commit: `7469958f17f02def7f22e90918a0b5650f650049`.
- [ ] Exact-head CI [47600720584](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/47600720584) was queued at handoff; hosted build, rendered audit and Chromium suites not yet verified. Vercel preview status was also pending. Do not merge PR #153 until all required checks pass and exact-head preview is validated.
- [ ] After passing CI, merge only PR #153 against current main, verify exact production commit and changed product pages, Shop Now, homepage, sitemap and IndexNow acknowledgement. Google indexing/ranking remain unverified absent Search Console evidence.
- [ ] Keep device prices as source-of-truth ex-GST values: G17 ₹1,200; BT-50 ₹1,200; GX03 ₹1,500; S15 ₹3,000. Airtel IoT SIM 12 months ₹540 + GST, software/platform 12 months ₹150 + GST and shipping/handling ₹250 + GST remain separately disclosed; no aggregate order total. Installation separately quoted. No unsupported GX03/S15 specs or fabricated images.
- [ ] Next geographic batch after product release: substantive existing Odisha/Bhubaneswar guide improvement, then Jharkhand/Ranchi and West Bengal/Kolkata. Keep Chandigarh, Dera Bassi, Mohali, Zirakpur and Kharar priorities. International expansion remains on hold; do not deindex existing approved international routes or change the global switch.


## 2026-12-07 product batch continuation — telephone-schema regression

- [x] Re-read main `fa8010196a483c0b41c25f574271960b977a01b6`, open PR #153, route tree, sitemap generator, this ledger and SEO maintenance rules. PR #153 remains the sole active product SEO batch; combined review #142 and draft contact PR #145 were not merged or altered.
- [x] Inspected failed exact-head run [47600749664](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/47600749664). Source SEO rendered audit passed all 2,044 public URLs; product showcase Chromium journey passed. Home browser failed at `verifyPublicPhone` because its JSON-LD telephone assertion expected WhatsApp `+917717394007`, contradicting its own call-link expectation `tel:+918899729705` and the root Organization/LocalBusiness telephone and ContactPoint values, which are `+918899729705`.
- [x] Corrected only that stale test expectation to `+918899729705` in `test/browser/home-premium.mjs`; commit `33a2e638740ab23910926c5f0a54e66922c2429b`. No test disabled and no failure evidence removed.
- [ ] Exact-head workflow [47739055808](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/47739055808) is in progress; require all source SEO/lint/regression/build/rendered SEO and GPS/product/Home/Shop browser suites plus Vercel preview before merge.
- [x] Live crawl 7 Dec: homepage and Chandigarh display Sales +91 77173 94007, while India hub displays +91 88997 29705. Owner-confirmed calling number is +91 88997 29705; WhatsApp is +91 77173 94007. This remains a separate public header/contact inconsistency; do not expand the product PR scope blindly. /shop-now still shows old bundled SIM/platform/shipping charges and aggregate payable totals; PR #153 is not yet deployed. Existing G17/BT-50 pages are readable; GX03/S15, Patna, robots.txt, sitemap.xml and sampled priority child routes could not be retrieved in this session. Retrieval failure is not an outage finding.
- [ ] After #153 passes and publishes, verify product prices, separate GST/extra charges, no aggregate total, catalogue and new product canonicals on exact production commit; then resolve public call-vs-WhatsApp display inconsistency in a separate current-main-based batch. Next geographic work remains existing Odisha/Bhubaneswar, then Jharkhand/Ranchi and West Bengal/Kolkata. Keep five northern priority locations. International expansion remains on hold; no backend/panel/database/device changes.


## 8 December 2026 Shop Now browser regression correction

- [x] Rechecked current main, open SEO PR #153, product routes/catalogue, `/shop-now`, sitemap generator, `docs/pan-india-seo-progress.md` and `docs/seo-maintenance.md` before resuming the unfinished product batch. No new geographic URL was added; PR #142 and draft #145 remain untouched.
- [x] Inspected exact-head GitHub Actions run [47739129111](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/47739129111). Source SEO audit passed all 2,044 public URLs; lint, regressions, QR, production build, GPS browser suite, product showcase, Delhi/Puducherry/J&K/Ladakh/Andaman/Lakshadweep/Patna mobile+no-JS guide checks, and premium Home browser suite passed. Only `test/browser/shop-pricing.mjs` failed because it still asserted the retired bundled totals (e.g. ₹2,525/₹2,879/₹4,649) and old discounts/aggregate amounts, while the updated UI correctly displays device price, GST, SIM, platform and shipping as separate lines.
- [x] Updated the Shop Now browser assertions to validate owner-approved device prices (G17 ₹1,200; BT-50 ₹1,200; GX03 ₹1,500; S15 ₹3,000), separate 18% device GST, separately itemized SIM/platform/shipping charges, absence of old aggregate totals, preserved MRP, AIS 140 separate validity prices, dashcam exclusions and no-JavaScript rendering. No test was disabled. Test change committed as `a584f1436018c346857cb519400ac3a411cb790b`.
- [ ] Await exact-head CI triggered by this test-only correction. Re-run any failing job only after inspecting its evidence. Do not merge PR #153 until full workflow and Vercel preview pass against its current head.
- [ ] After release, verify exact production commit, G17/BT-50/GX03/S15 canonicals and product schema, catalogue cards, Shop Now separate charge disclosure, homepage contact display, sitemap and IndexNow acknowledgement. Google indexing/ranking remain unverified.
- [ ] The homepage crawl snapshot still shows the WhatsApp number as Sales (`+91 77173 94007`) while Contact/India hub identify calling as `+91 88997 29705`; WhatsApp remains `+91 77173 94007`. Resolve this in a separate current-main-based public contact batch after product release; do not blindly merge PR #145.
- [ ] After the product release, continue existing East India guide improvements in repository order: Odisha/Bhubaneswar, Jharkhand/Ranchi, West Bengal/Kolkata. Keep Chandigarh, Dera Bassi, Mohali, Zirakpur and Kharar priorities. International expansion remains on hold; no backend, panel, database, GPS server, device settings, DNS or GSC Wizard.


A follow-up review of the corrected WhatsApp assertion found one remaining wording mismatch: the enquiry message deliberately uses `shipping/handling` (not `Shipping & handling:`). Updated the browser assertion to match the actual separately itemized message, retaining the exact ₹250 + ₹45 GST check. Commit `6c06d560b18b776392c0307cd49c548de4ccba81`. Await a fresh exact-head workflow; no merge until it passes.
