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
- [ ] Await exact-head CI, source SEO/lint/build, full rendered audit and all Chromium suites. Do not merge or publish until every required check passes.
- [ ] Next after Patna: assess the existing Odisha city/state content, then Jharkhand and West Bengal; do not add thin duplicate URLs. Keep all five northern priority locations and existing canonicals. International expansion remains on hold.


## 10 December 2026 D6 DASH / shop regression repair

- [x] Re-read current main, open SEO PRs, the state/UT and locality inventory, maintenance rules, route source and sitemap generator. Current main is `1818bc91f888c5b30b947d6af1767751d17c6f34`; PR #153 product promotion, #154 AIS-140 Tricity, #156 status reconciliation, #145 draft contact routing and #142 combined review remain separate. No unrelated PR was merged.
- [x] Inspected failed main workflow [48080256239](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/48080256239) and its job log. The 147-test regression suite had 3 failures: D6 DASH now correctly has one source-approved ₹3,800 (GST-inclusive) Product Offer on the canonical shop.naviigps.com URL, but the generic test still prohibited all product offers; a round-off assertion hard-coded -₹0.20 although D6 shipping-only pricing yields a different calculated adjustment; the dashcam/OBD test still expected 9 offers/10 variants after D6 was added (actual 10/11). Source SEO and lint passed; build/browser/SEO audit were skipped after test failure.
- [x] Created branch `fix/d6-shop-regression-tests-20261210` from exact current main. Updated tests to permit only the source-approved D6 offer and canonical, calculate expected round-off from the pricing function rather than hard-code an amount, and expect the current 10 offer/11 variant inventory. No pricing, production UI, panel or backend behaviour was changed.
- [ ] Await exact-head hosted CI, build, rendered SEO audit and browser checks. These test changes are not a release and must not be merged until the complete required workflow passes.
- [ ] After this regression gate, resume PR #153 pricing/product promotion and PR #154 Tricity only after each branch is reconciled to current main and its own checks pass. Keep #145 draft, #142 untouched, and international expansion on hold.
- [ ] Geographic next batch remains existing Odisha/Bhubaneswar, then Jharkhand/Ranchi and West Bengal/Kolkata improvements; retain Chandigarh, Dera Bassi, Mohali, Zirakpur and Kharar priorities. Do not add alternate URLs.
- [ ] No IndexNow submission or Google indexing/ranking claim for this unmerged branch.


## 10 December 2026 live crawl and Patna release reconciliation

- [x] GitHub search confirms PR #152 (Patna district-accuracy update) merged on 2 Dec 2026. The earlier 30 Nov checklist still showed its CI/publication boxes unchecked; this is a stale ledger entry, not evidence that the code remains unmerged. Do not recreate Patna or add another URL. Exact production commit and changed-page live verification still require deployment evidence.
- [x] Fresh bounded crawl: homepage and `/gps-tracker-india` returned rendered HTML with unique page titles/H1s and useful India navigation. Homepage still exposes the old header Sales label `+91 77173 94007`; India hub shows the same label. Direct page crawl did not establish whether the telephone anchor/schema use the correct channel. Keep the existing #145 channel-routing draft under review; do not claim this issue fixed.
- [x] `/products/g17-gps-tracker` and `/products/bt50-vehicle-gps-tracker` returned distinct titles and one visible H1 each; their visible specification and feature sections are present. Homepage product showcase still contains seven featured cards and does not yet feature GX03/S15.
- [x] `/shop-now` crawl shows device price and GST as separate rows, with Airtel SIM, platform and shipping each separately itemised for GPS/OBD/AIS offers; dashcam rows show shipping only. A combined total/final payable is displayed after those separate components. This is an order-level calculation, not a claim that SIM/platform/shipping are included in the device price. Do not label this alone as a pricing-disclosure defect; PR #153 must still be reviewed for exact owner-approved pricing and all model routes.
- [x] Direct retrieval of `/robots.txt`, `/sitemap.xml`, Patna and Chandigarh failed in this web session. No HTTP status, outage, canonical or sitemap omission is inferred from those retrieval errors. The source `app/robots.ts` points to `https://naviigps.com/sitemap.xml`; `app/sitemap.ts` derives product routes from the product catalogue and includes state/UT and curated district/city registries.
- [ ] PR #157 exact-head CI is in progress (workflow 48462705313). Do not merge until regression, build, rendered SEO audit and all browser suites pass.


## 11 December 2026 canonical/sitemap audit correction

- [x] Rechecked main `1818bc91f888c5b30b947d6af1767751d17c6f34`, all open PRs, route registry, sitemap generator and this ledger. Only PR #157 is currently open; its D6 regression-test correction was not enough to pass the rendered whole-site audit.
- [x] Exact PR #157 run [48462796846](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/48462796846): dependency installation, SEO source checks, lint, 147 regression tests, QR verification, production build and GPS Chromium suites all passed. The rendered audit then failed on five findings: `/shop-now` canonical and Open Graph point to `https://shop.naviigps.com/` while sitemap listed the naviigps.com route; D6 DASH title repeated the brand suffix; D6 canonical and Open Graph point to the shop subdomain while sitemap listed the naviigps.com route. Product/Home/Shop browser suites were skipped after this audit failure. This is a real generated-metadata/sitemap mismatch, not a network failure.
- [x] Started a focused follow-up branch from exact PR #157 head. It removes the cross-domain-canonical Shop Now route and D6 DASH route from the naviigps.com sitemap (the shop-domain canonicals remain authoritative), removes the duplicated D6 title brand so the shared title template adds it once, and makes the D6 ItemPage schema use the same absolute shop-domain URL as its canonical. Existing product routes, prices, route registry and international setting are unchanged.
- [ ] Exact-head source SEO, lint, all regressions, production build, rendered whole-site audit and every Chromium/browser/mobile suite must pass before merge. Do not submit IndexNow or claim publication before exact production deployment verification.
- [ ] Next geographic work remains substantive improvements to existing Odisha/Bhubaneswar, Jharkhand/Ranchi and West Bengal/Kolkata pages; preserve Chandigarh, Dera Bassi, Mohali, Zirakpur and Kharar priorities. International expansion stays on hold; do not change existing published international route configuration.


## 12 December 2026 – PR #158 rendered/browser follow-up

- [x] Re-read current-main progress and maintenance ledgers, open SEO PR inventory, route/registry notes and current sitemap workflow before resuming the open canonical/sitemap batch. All 36 state/UT hubs remain recorded; locality depth is partial. The five northern priority locations remain protected. No new international routes or changes to the existing international switch.
- [x] PR #158 exact-head workflow [48699509791](https://github.com/skdhall450-code/navii-gps-pro/actions/runs/48699509791) passed dependency installation, SEO source validation, lint, 147/147 regressions, QR checks, production build, GPS Chromium suites and the rendered SEO audit, then failed only in product showcase Chromium at `test/browser/product-showcase.mjs:32`: the local production build rendered 8 catalogue cards while the stale assertion expected 7. The Products page reports 8 featured products and 8 product cards; this is a stale browser fixture, not a site runtime failure.
- [x] Corrected the product catalogue count assertion from 7 to 8 on the original PR #158 branch. The homepage featured section is separate and remains expected to show 7 cards; its assertion is intentionally unchanged because the current homepage has seven featured products.
- [x] Bounded live crawl 12 December: homepage and India hub are readable; homepage currently shows seven featured product cards and the owner Sales label incorrectly displays WhatsApp number +91 77173 94007. Owner-correct channels remain Sales/call +91 88997 29705 and WhatsApp +91 77173 94007. Products page reports 8 featured products. Shop Now visibly itemises device prices, device GST, SIM, software/platform and shipping/handling separately and also displays a final order payable; do not misdescribe separate line items as bundled into the device price. robots.txt, sitemap.xml, Odisha, Jharkhand and West Bengal direct fetches were unavailable in this web session; this is a retrieval limitation, not a confirmed outage.
- [ ] Exact-head validation of this count correction and docs must pass the full workflow before PR #158 can merge. No checks are bypassed. Do not merge #157 independently or use combined review #142.
- [ ] Next substantive content batch after this release gate: improve the existing Odisha/Bhubaneswar guide, then Jharkhand/Ranchi and West Bengal/Kolkata; preserve existing URLs. Product follow-up: promote GX03 and S15 from their dedicated product routes into the homepage showcase only after reviewing actual product catalogue data, approved imagery and exact compatibility details. Keep device prices source-controlled and show SIM, platform, shipping and GST separately.
- [ ] Production release, exact deployed commit, live changed URLs and IndexNow acceptance remain unverified for PR #158. Google indexing/ranking remains unverified. GSC Wizard not used.


## 17 December 2026 – Kolkata municipal and industrial-corridor guide improvement

- [x] Re-read current main `8b686051d777f3b8a384d972d3ae38e3b5b57bb4`, open SEO PRs, route registry, robots source, generated-sitemap workflow reference, and both durable ledgers before selecting work. All 36 state/UT hubs already exist; no new UT hub or alternate location URL is needed.
- [x] Inspected open PR #161. Its base is still `1818bc91f888c5b30b947d6af1767751d17c6f34`, so it is behind current main after #158. Its prior run #49708389734 was cancelled during `npm ci` (runner cancellation, not a code failure); run #49708453580 exposed four assertions and branch mergeability is dirty. Do not merge it until reconciled and fully revalidated.
- [x] Main commit #158 merge `8b686051d777f3b8a384d972d3ae38e3b5b57bb4` has GitHub main workflow #49708540462 success and Vercel commit status success. This verifies build/deployment status, not Google indexing. No IndexNow acceptance for this exact commit was returned in this run.
- [x] Updated the existing Kolkata record in `lib/seo/priorityCities.ts`; no new URL. City areas now remain within Kolkata Municipal Corporation context (B.B.D. Bagh/Esplanade, Park Street, Tollygunge, Behala and Jadavpur). New local guidance distinguishes the city's 16 boroughs/144 wards from regional industrial-corridor trips; Dankuni–Haldia and Dankuni–Kalyani are described as separate state corridor journeys, not Kolkata neighbourhoods.
- [x] Primary geography sources checked 17 Dec 2026: Kolkata Municipal Corporation basic statistics and borough/ward administration https://www.kmcgov.in/KMCPortal/jsp/BasicStatistics.jsp and https://www.kmcgov.in/KMCPortal/jsp/BPLHome.jsp ; West Bengal Industrial and Economic Corridors https://corridor.wbidc.com/ . These sources support the municipal/corridor distinction only; they do not imply NAVII GPS installation coverage.
- [ ] Exact-head source SEO, lint, regression, build, full rendered SEO audit and desktop/mobile browser validation are pending on the new branch/PR. No merge, production publication or IndexNow submission until all required checks pass.
- [ ] Live sample on 17 Dec: homepage, India hub, Shop Now, G17, BT-50 and Chandigarh guide were retrievable. Homepage still shows legacy counters/certification badges and Sales label +91 77173 94007; Shop Now still says GPS/OBD/AIS offers include SIM/platform charges. PR #161 addresses those, but remains unreleased. robots.txt, sitemap.xml, Bhubaneswar and Ranchi direct web retrieval failed in this run; classify as tool retrieval failures, not confirmed site outages.
- [ ] Next ordered backlog: reconcile PR #161 to current main and validate; then PR #160 Tricity locality coverage; PR #153 four product routes/pricing/enquiry; PR #159 Bhubaneswar/Ranchi; continue Kolkata after this improvement only if audit identifies a distinct gap. Preserve Chandigarh, Dera Bassi, Mohali, Zirakpur, Kharar and existing Punjab/Himachal/Haryana/Delhi guides. International expansion remains on hold.
- [x] No product/device prices, hardware specifications, backend, tracking panel, database, services, DNS or device settings changed. GSC Wizard not used. Existing international routes/configuration left unchanged.
