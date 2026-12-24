# AIS-140 Punjab and Haryana location SEO scope — 24 December 2026

## Owner-approved scope
- New geographic AIS-140 VLTD SEO expansion is limited to Punjab and Haryana.
- No new general GPS, OBD, dash camera, non-AIS device, other-state or international location pages are part of this work.
- Preserve existing canonical routes and already-published pages; do not mass-delete or deindex unrelated pages.
- Chandigarh is a pre-existing Tricity enquiry route and is retained as legacy coverage; new state directory expansion is only Punjab and Haryana.

## Current implementation in this branch
- State directory routes: /ais-140-gps/punjab and /ais-140-gps/haryana.
- District routes are generated from the existing curated Punjab/Haryana administrative registries.
- Town/city routes are generated from the existing Punjab/Haryana locality registries.
- State, district and town routes have unique title/description/canonical, breadcrumbs, contextual copy, FAQs and JSON-LD.
- AIS-140 routes are added to sitemap generation.
- The AIS-140 hub links directly to both state directories and its Service areaServed is narrowed to Punjab and Haryana.
- All location pages are enquiry pages only. They do not claim a local branch, technician presence, guaranteed appointment, state enlistment, model approval or completed installation.

## Administrative source and village-level data
- Punjab has 23 districts in the Government of India Integrated Government Online Directory, updated 24 Dec 2026: https://igod.gov.in/sg/PB/E042/organizations
- Haryana's government district list page is stale (22 districts, last updated 19 May 2020). Hansi's district administration confirms Hansi became the 23rd district on 22 Dec 2025: https://hansi.haryana.gov.in/about-district/
- The Ministry of Panchayati Raj Local Government Directory (LGD) is the source of record for current district, sub-district and village codes; the OGD dataset is updated monthly: https://data.gov.in/catalog/local-government-directory-lgd
- Village names, LGD codes, current district/sub-district mapping and PIN codes must be imported from a dated LGD export before publishing a village directory. Do not invent village names or rely on old Census 2011 lists as current boundaries.
- Next village phase: add searchable village directories to each district page using verified LGD records, retain village names as directory entries, and create individual indexable village landing pages only where there is distinct, useful AIS-140 content and a legitimate user-serving purpose. Do not mass-generate thin doorway pages.
- For Punjab, also verify model registration requirements against the Punjab Transport Department's current official notices. For all states/UTs, check valid Type Approval, COP, vehicle category and relevant backend/enlistment requirements per model and deployment. Never claim NAVII's own enlistment or certification without company-specific evidence.

## Release gates
- Exact-head CI: source SEO, lint, regression, production build, full rendered sitemap SEO audit and all Chromium/mobile suites.
- Inspect generated route count and audit duplicate title/canonical/FAQ/schema parity.
- After merge, verify exact production commit, state/district/town routes, sitemap inclusion and IndexNow acknowledgement separately from Google indexing/ranking.
