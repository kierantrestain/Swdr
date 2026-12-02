# Commercial release audit — 2026-12-02

Status: **NOT CLEARED FOR COMMERCIAL DISTRIBUTION**. This is a preliminary evidence review, not a certification.

Reviewed base commit: `af56be84280966ab923b592a9990707a87c622db`.

## Findings

No Actions run at base commit. npm lock: 53 non-dev package entries, 13 missing licence metadata (including pg family, lucide-react, yaml). No root SBOM/security policy found. Resolve each missing licence from pinned distributions; verify fonts and build output.

## Mandatory remaining evidence

- Release-specific dependency and asset inventory with verified licence texts and notices; reconcile shipped binaries/images with source and lockfiles.
- Full repository history secret scan, including tags, branches, workflow artifacts/logs; rotate any exposed credentials. No full-history scan was performed in this review.
- Confirm legal entity, contributor/contractor rights and any assignments, prior grants, upstream terms and customer/service agreements. Do not assert unverified ownership.
- Execute clean install, critical end-to-end journeys, security and data protection checks for the exact deployable release. A workflow success alone is not a security clearance.
- Where copyleft applies, publish/offer complete corresponding source of the exact covered release, including required build materials; test the offer from a customer account. See https://www.gnu.org/licenses/gpl-faq.html and https://www.gnu.org/licenses/agpl-3.0.en.html.
- Record actual approval and evidence before distributing or making production-readiness claims. Do not mark any unverified item as passed.

No application or deployment settings were changed by this audit.
