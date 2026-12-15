export const REPO_FULL_NAME = "cloud-itonami/app-itonami-mihari" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-mihari-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.miharierrorwatch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMihari" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mihari Error Watch" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a browser-local Sentry-compatible error tracking dapp that ingests envelopes and events, groups them into issues, triages, and exports in Sentry wire format." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mihari-error-watch-osdk/1" as const;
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
  "IssueGroup": "issueId",
  "TriageRecord": "triageId",
  "ExportBundle": "bundleId",
  "GuestArtifact": "artifactId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-envelope": {
    "objectType": "ErrorEnvelope",
    "primaryKey": "envelopeId"
  },
  "group-events-into-issue": {
    "objectType": "IssueGroup",
    "primaryKey": "issueId"
  },
  "triage-issue": {
    "objectType": "TriageRecord",
    "primaryKey": "triageId"
  },
  "export-sentry-bundle": {
    "objectType": "ExportBundle",
    "primaryKey": "bundleId"
  },
  "verify-guest-parity": {
    "objectType": "GuestArtifact",
    "primaryKey": "artifactId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
