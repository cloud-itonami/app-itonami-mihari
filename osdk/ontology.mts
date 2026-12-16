import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objErrorEnvelope = defineObject({
  apiName: "ErrorEnvelope",
  displayName: "Error Envelope",
  pluralDisplayName: "Error Envelopes",
  description: "A Sentry-compatible envelope containing one or more error events, ingested from local files or API responses.",
  primaryKeyPropertyApiName: "envelopeId",
  titlePropertyApiName: "envelopeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    envelopeId: str(),
    sourcePath: str(),
    byteLength: int(),
    ingestedAt: ts(),
    isValid: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objErrorEvent = defineObject({
  apiName: "ErrorEvent",
  displayName: "Error Event",
  pluralDisplayName: "Error Events",
  description: "A single Sentry-compatible error event extracted from an envelope, representing one exception occurrence.",
  primaryKeyPropertyApiName: "eventId",
  titlePropertyApiName: "eventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eventId: str(),
    issueId: str(),
    occurredAt: ts(),
    exceptionType: str(),
    stackTraceHash: str(),
    eventCount: int(),
    envelopeId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIssueGroup = defineObject({
  apiName: "IssueGroup",
  displayName: "Issue Group",
  pluralDisplayName: "Issue Groups",
  description: "A group of error events sharing the same fingerprint, modeled after Sentry's issue grouping algorithm.",
  primaryKeyPropertyApiName: "issueGroupId",
  titlePropertyApiName: "issueGroupId",
  implementsInterfaces: interfaceMapping,
  properties: {
    issueGroupId: str(),
    fingerprint: str(),
    title: str(),
    firstSeenAt: ts(),
    lastSeenAt: ts(),
    isResolved: bool(),
    eventId: str(),
    artifactId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTriageRecord = defineObject({
  apiName: "TriageRecord",
  displayName: "Triage Record",
  pluralDisplayName: "Triage Records",
  description: "A triage decision applied to an issue group, capturing severity, assignee, and workflow state.",
  primaryKeyPropertyApiName: "triageId",
  titlePropertyApiName: "triageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    triageId: str(),
    severity: str(),
    assignee: str(),
    triagedAt: ts(),
    isEscalated: bool(),
    issueGroupId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGuestArtifact = defineObject({
  apiName: "GuestArtifact",
  displayName: "Guest Artifact",
  pluralDisplayName: "Guest Artifacts",
  description: "A WASM guest module artifact with provenance metadata, used to verify that the browser-side computation matches the trusted core.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    wasmDigest: str(),
    byteSize: int(),
    compiledAt: ts(),
    parityScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExportBundle = defineObject({
  apiName: "ExportBundle",
  displayName: "Export Bundle",
  pluralDisplayName: "Export Bundles",
  description: "A Sentry-compatible JSON and envelope export bundle generated from triaged issue groups for external consumption.",
  primaryKeyPropertyApiName: "bundleId",
  titlePropertyApiName: "bundleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bundleId: str(),
    eventCount: int(),
    issueCount: int(),
    generatedAt: ts(),
    isSentryCompatible: bool(),
    issueGroupId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
      apiName: "sourceEnvelope",
      displayName: "sourceEnvelope",
      pluralDisplayName: "sourceEnvelope",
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
      apiName: "memberEvents",
      displayName: "memberEvents",
      pluralDisplayName: "memberEvents",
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
      apiName: "triagedIssue",
      displayName: "triagedIssue",
      pluralDisplayName: "triagedIssue",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "issueGroupId",
});

export const linkGuestArtifactValidatesIssue = defineLink({
  apiName: "guestArtifactValidatesIssue",
  one: {
    object: objGuestArtifact,
    metadata: {
      apiName: "validatedIssues",
      displayName: "validatedIssues",
      pluralDisplayName: "validatedIssues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIssueGroup,
    metadata: {
      apiName: "validatingArtifact",
      displayName: "validatingArtifact",
      pluralDisplayName: "validatingArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "artifactId",
});

export const linkIssueGroupFeedsExport = defineLink({
  apiName: "issueGroupFeedsExport",
  one: {
    object: objIssueGroup,
    metadata: {
      apiName: "exportBundles",
      displayName: "exportBundles",
      pluralDisplayName: "exportBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExportBundle,
    metadata: {
      apiName: "sourceIssues",
      displayName: "sourceIssues",
      pluralDisplayName: "sourceIssues",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "issueGroupId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "mihariErrorSentryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "mihariErrorSentryGovernedRecords",
      displayName: "mihariErrorSentryGovernedRecords",
      pluralDisplayName: "mihariErrorSentryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objErrorEnvelope,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "mihariErrorSentryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "mihariErrorSentryDomainItems",
      displayName: "mihariErrorSentryDomainItems",
      pluralDisplayName: "mihariErrorSentryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objErrorEnvelope,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestEnvelope = defineCreateObjectAction({
  objectType: objErrorEnvelope,
  apiName: "ingest-envelope",
  displayName: "Ingest Envelope",
  description: "Ingest a Sentry-compatible envelope from a local file or API response, creating an ErrorEnvelope record and extracting contained ErrorEvents.",
  status: "active",
  parameterConfiguration: {
    envelopeId: reqStr(),
    sourcePath: reqStr(),
    byteLength: reqInt(),
    ingestedAt: reqTs(),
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
  description: "Group extracted ErrorEvents by fingerprint into an IssueGroup, computing firstSeenAt, lastSeenAt, and eventCount aggregates.",
  status: "active",
  parameterConfiguration: {
    issueGroupId: reqStr(),
    fingerprint: reqStr(),
    title: reqStr(),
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
  description: "Apply a triage decision to an IssueGroup, assigning severity, assignee, and optional escalation status.",
  status: "active",
  parameterConfiguration: {
    triageId: reqStr(),
    severity: reqStr(),
    assignee: reqStr(),
    triagedAt: reqTs(),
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
  description: "Run parity tests between the WASM guest core and the adapter, recording the parityScore and validating the artifact digest.",
  status: "active",
  parameterConfiguration: {
    artifactId: reqStr(),
    wasmDigest: reqStr(),
    byteSize: reqInt(),
    compiledAt: reqTs(),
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
  description: "Generate a Sentry-compatible JSON and envelope export bundle from triaged IssueGroups, producing a new ExportBundle record.",
  status: "active",
  parameterConfiguration: {
    bundleId: reqStr(),
    eventCount: reqInt(),
    issueCount: reqInt(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
