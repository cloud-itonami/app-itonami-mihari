import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-mihari under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objErrorEnvelope = defineObject({
  apiName: "ErrorEnvelope",
  displayName: "Error Envelope",
  pluralDisplayName: "Error Envelopes",
  description: "A Sentry-compatible envelope containing one or more events, ingested from file or API payload.",
  primaryKeyPropertyApiName: "envelopeId",
  titlePropertyApiName: "envelopeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    envelopeId: str(),
    ingestedAt: ts(),
    eventCount: int(),
    byteLength: int(),
    sourceFormat: str(),
    artifactId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objErrorEvent = defineObject({
  apiName: "ErrorEvent",
  displayName: "Error Event",
  pluralDisplayName: "Error Events",
  description: "A single Sentry-compatible error event extracted from an envelope.",
  primaryKeyPropertyApiName: "eventId",
  titlePropertyApiName: "eventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eventId: str(),
    occurredAt: ts(),
    platform: str(),
    level: str(),
    message: str(),
    culprit: str(),
    envelopeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIssueGroup = defineObject({
  apiName: "IssueGroup",
  displayName: "Issue Group",
  pluralDisplayName: "Issue Groups",
  description: "A grouping of related error events into a single issue, following Sentry grouping semantics.",
  primaryKeyPropertyApiName: "issueId",
  titlePropertyApiName: "issueId",
  implementsInterfaces: interfaceMapping,
  properties: {
    issueId: str(),
    title: str(),
    eventCount: int(),
    firstSeenAt: ts(),
    lastSeenAt: ts(),
    isResolved: bool(),
    eventId: str(),
    bundleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriageRecord = defineObject({
  apiName: "TriageRecord",
  displayName: "Triage Record",
  pluralDisplayName: "Triage Records",
  description: "A triage decision applied to an issue group, recording severity and workflow state.",
  primaryKeyPropertyApiName: "triageId",
  titlePropertyApiName: "triageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    triageId: str(),
    assignedLevel: str(),
    workflowState: str(),
    triagedAt: ts(),
    notes: str(),
    issueId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExportBundle = defineObject({
  apiName: "ExportBundle",
  displayName: "Export Bundle",
  pluralDisplayName: "Export Bundles",
  description: "A generated export containing issue listings and events in Sentry-compatible JSON and envelope format.",
  primaryKeyPropertyApiName: "bundleId",
  titlePropertyApiName: "bundleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bundleId: str(),
    generatedAt: ts(),
    issueCount: int(),
    eventCount: int(),
    format: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGuestArtifact = defineObject({
  apiName: "GuestArtifact",
  displayName: "Guest Artifact",
  pluralDisplayName: "Guest Artifacts",
  description: "A compiled WASM guest module with provenance and publication metadata, used for parity verification.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    byteSize: int(),
    compiledAt: ts(),
    targetTriple: str(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEnvelopeContainsEvent = defineLink({
  apiName: "envelopeContainsEvent",
  one: {
    object: objErrorEnvelope,
    metadata: {
      apiName: "events",
      displayName: "events",
      pluralDisplayName: "events",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objErrorEvent,
    metadata: {
      apiName: "envelope",
      displayName: "envelope",
      pluralDisplayName: "envelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "envelopeId",
});

export const linkEventBelongsToIssue = defineLink({
  apiName: "eventBelongsToIssue",
  one: {
    object: objErrorEvent,
    metadata: {
      apiName: "issues",
      displayName: "issues",
      pluralDisplayName: "issues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIssueGroup,
    metadata: {
      apiName: "event",
      displayName: "event",
      pluralDisplayName: "event",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "eventId",
});

export const linkIssueHasTriage = defineLink({
  apiName: "issueHasTriage",
  one: {
    object: objIssueGroup,
    metadata: {
      apiName: "triageRecords",
      displayName: "triageRecords",
      pluralDisplayName: "triageRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTriageRecord,
    metadata: {
      apiName: "issue",
      displayName: "issue",
      pluralDisplayName: "issue",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "issueId",
});

export const linkBundleIncludesIssue = defineLink({
  apiName: "bundleIncludesIssue",
  one: {
    object: objExportBundle,
    metadata: {
      apiName: "issues",
      displayName: "issues",
      pluralDisplayName: "issues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIssueGroup,
    metadata: {
      apiName: "bundle",
      displayName: "bundle",
      pluralDisplayName: "bundle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bundleId",
});

export const linkGuestProducesArtifact = defineLink({
  apiName: "guestProducesArtifact",
  one: {
    object: objGuestArtifact,
    metadata: {
      apiName: "processedEnvelopes",
      displayName: "processedEnvelopes",
      pluralDisplayName: "processedEnvelopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objErrorEnvelope,
    metadata: {
      apiName: "guest",
      displayName: "guest",
      pluralDisplayName: "guest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const actionIngestEnvelope = defineCreateObjectAction({
  objectType: objErrorEnvelope,
  apiName: "ingest-envelope",
  displayName: "Ingest Envelope",
  description: "Parse a Sentry-compatible envelope from file or API payload and create an ErrorEnvelope record with extracted events.",
  status: "active",
  parameterConfiguration: {
    envelopeId: reqStr(),
    ingestedAt: reqTs(),
    eventCount: reqInt(),
    byteLength: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGroupEventsIntoIssue = defineCreateObjectAction({
  objectType: objIssueGroup,
  apiName: "group-events-into-issue",
  displayName: "Group Events Into Issue",
  description: "Apply Sentry grouping logic to cluster related ErrorEvents into a new IssueGroup.",
  status: "active",
  parameterConfiguration: {
    issueId: reqStr(),
    title: reqStr(),
    eventCount: reqInt(),
    firstSeenAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriageIssue = defineCreateObjectAction({
  objectType: objTriageRecord,
  apiName: "triage-issue",
  displayName: "Triage Issue",
  description: "Apply a triage decision (severity, workflow state) to an IssueGroup and record the TriageRecord.",
  status: "active",
  parameterConfiguration: {
    triageId: reqStr(),
    assignedLevel: reqStr(),
    workflowState: reqStr(),
    triagedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExportSentryBundle = defineCreateObjectAction({
  objectType: objExportBundle,
  apiName: "export-sentry-bundle",
  displayName: "Export Sentry Bundle",
  description: "Generate an export bundle containing issue listings and events in Sentry-compatible JSON or envelope format.",
  status: "active",
  parameterConfiguration: {
    bundleId: reqStr(),
    generatedAt: reqTs(),
    issueCount: reqInt(),
    eventCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyGuestParity = defineCreateObjectAction({
  objectType: objGuestArtifact,
  apiName: "verify-guest-parity",
  displayName: "Verify Guest Parity",
  description: "Run parity tests comparing guest WASM output against adapter results and record verification status.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    byteSize: reqInt(),
    compiledAt: reqTs(),
    targetTriple: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
