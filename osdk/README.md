<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-mihari — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-mihari-v1`
- **Display Name**: Mihari Error Sentry Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `mihariErrorSentryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `mihariErrorSentryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ErrorEnvelope` (PK: `envelopeId`) — A Sentry-compatible envelope containing one or more error events, ingested from local files or API responses.
- `ErrorEvent` (PK: `eventId`) — A single Sentry-compatible error event extracted from an envelope, representing one exception occurrence.
- `IssueGroup` (PK: `issueGroupId`) — A group of error events sharing the same fingerprint, modeled after Sentry's issue grouping algorithm.
- `TriageRecord` (PK: `triageId`) — A triage decision applied to an issue group, capturing severity, assignee, and workflow state.
- `GuestArtifact` (PK: `artifactId`) — A WASM guest module artifact with provenance metadata, used to verify that the browser-side computation matches the trusted core.
- `ExportBundle` (PK: `bundleId`) — A Sentry-compatible JSON and envelope export bundle generated from triaged issue groups for external consumption.
