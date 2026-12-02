# Commercial licence audit

**Release clearance: NO.** The checks below apply to the candidate source tree. A verified commercial package and complete release-specific inventory are pending.

## Candidate and evidence

- Default branch and PR base `main` at [`af56be84280966ab923b592a9990707a87c622db`](https://github.com/kierantrestain/Swdr/tree/af56be84280966ab923b592a9990707a87c622db).
- Compliance candidate inspected at [`d4093dbc98e8bccb0f702c878dcbf5394034491d`](https://github.com/kierantrestain/Swdr/tree/d4093dbc98e8bccb0f702c878dcbf5394034491d), [PR #2](https://github.com/kierantrestain/Swdr/pull/2).
- Candidate source version `0.1.0`.
- [Earlier release audit](COMMERCIAL-RELEASE-AUDIT.md) and [product licensing policy](PRODUCT-LICENSING.md).

[npm lockfile](package-lock.json) and [production npm notices](THIRD_PARTY_NOTICES.md). The evidence register records package archives matching lockfile integrity. Generated SWDR theme files record Astryx CLI/core 0.7.16.

[CycloneDX lockfile inventory](sbom.npm-lock.cdx.json) records 53 production lockfile entries across 52 distinct packages, with archive hashes and lockfile paths. Coverage of optional platform packages, operating system and native libraries, build inputs, bundled assets and actual release files still requires artifact reconciliation.

## Commercial distribution permissions

| Hosted SaaS | Paid licence | Private deployment | White-label | Required notices | Overall |
| --- | --- | --- | --- | --- | --- |
| NO | NO | NO | NO | NO | NO |

Engineering must establish the source and redistribution rights for the seven `public/portraits/*.jpg` images introduced at [649c095](https://github.com/kierantrestain/Swdr/commit/649c0959c2494c21a81b3b1bf869f8a7e83db1ca), confirm rights for the two application icons, and verify notices in the customer deployment including the serverless output. The local Vite build includes the notices for ProseMirror, Astryx and Courier Prime. The package gate validates lockfile versions and integrity against the evidence before copying notices. The notice result is NO until the asset rights and exact deployment output are verified. All 13 production npm entries with missing lockfile licence fields now have upstream terms recorded and notices collected. The pg-types and pgpass package READMEs contain the MIT texts and match their pinned upstream revisions.

## Pinned npm archive evidence

Each archive below matched the lockfile integrity digest. The manifest field is recorded separately from the text actually supplied in the archive. Linux libvips entries cover only the listed glibc packages.

| Package | Version | Declared terms | Top-level licence or notice supplied |
| --- | --- | --- | --- |
| [csstype](https://registry.npmjs.org/csstype/-/csstype-3.2.3.tgz) | 3.2.3 | MIT | LICENSE |
| [lucide-react](https://registry.npmjs.org/lucide-react/-/lucide-react-0.468.0.tgz) | 0.468.0 | ISC | LICENSE |
| [pg-int8](https://registry.npmjs.org/pg-int8/-/pg-int8-1.0.1.tgz) | 1.0.1 | ISC | LICENSE |
| [pg-types](https://registry.npmjs.org/pg-types/-/pg-types-2.2.0.tgz) | 2.2.0 | MIT | README.md |
| [pg](https://registry.npmjs.org/pg/-/pg-8.20.0.tgz) | 8.20.0 | MIT | LICENSE |
| [pgpass](https://registry.npmjs.org/pgpass/-/pgpass-1.0.5.tgz) | 1.0.5 | MIT | README.md |
| [postgres-array](https://registry.npmjs.org/postgres-array/-/postgres-array-2.0.0.tgz) | 2.0.0 | MIT | license |
| [postgres-bytea](https://registry.npmjs.org/postgres-bytea/-/postgres-bytea-1.0.1.tgz) | 1.0.1 | MIT | license |
| [postgres-date](https://registry.npmjs.org/postgres-date/-/postgres-date-1.0.7.tgz) | 1.0.7 | MIT | license |
| [postgres-interval](https://registry.npmjs.org/postgres-interval/-/postgres-interval-1.2.0.tgz) | 1.2.0 | MIT | license |
| [split2](https://registry.npmjs.org/split2/-/split2-4.2.0.tgz) | 4.2.0 | ISC | LICENSE |
| [xtend](https://registry.npmjs.org/xtend/-/xtend-4.0.2.tgz) | 4.0.2 | MIT | LICENSE |
| [yaml](https://registry.npmjs.org/yaml/-/yaml-2.8.4.tgz) | 2.8.4 | ISC | LICENSE |

Exact upstream READMEs with full MIT texts: [pg-types](https://github.com/brianc/node-pg-types/blob/d9d9dfb87eb50914043cbc178c301b7dd3b0c50d/README.md), [pgpass](https://github.com/hoegaarden/pgpass/blob/4230ed5e417ba6044ea7eb80b7c33db9ec301398/README.md).
