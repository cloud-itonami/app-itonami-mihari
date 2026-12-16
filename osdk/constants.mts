export const REPO_FULL_NAME = "cloud-itonami/app-itonami-mihari" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-mihari-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.miharierrorsentry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMihari" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mihari Error Sentry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Browser-local Sentry-compatible error tracking ontology covering envelope ingestion, event grouping, triage, guest artifact verification, and export bundle generation." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "mihariErrorSentryToRepositoryAnchor",
    "fromObject": "ErrorEnvelope",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "mihariErrorSentryToCanonicalParent",
    "fromObject": "ErrorEnvelope",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/mihari-error-sentry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ErrorEnvelope": "envelopeId",
  "ErrorEvent": "eventId",
  "IssueGroup": "issueGroupId",
  "TriageRecord": "triageId",
  "GuestArtifact": "artifactId",
  "ExportBundle": "bundleId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-envelope": {
    "objectType": "ErrorEnvelope",
    "primaryKey": "envelopeId"
  },
  "group-events-into-issue": {
    "objectType": "IssueGroup",
    "primaryKey": "issueGroupId"
  },
  "triage-issue": {
    "objectType": "TriageRecord",
    "primaryKey": "triageId"
  },
  "verify-guest-parity": {
    "objectType": "GuestArtifact",
    "primaryKey": "artifactId"
  },
  "export-sentry-bundle": {
    "objectType": "ExportBundle",
    "primaryKey": "bundleId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
