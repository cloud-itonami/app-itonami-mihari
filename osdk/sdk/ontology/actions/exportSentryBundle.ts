import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace exportSentryBundle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bundleId: {
      displayName: 'BundleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    eventCount: {
      displayName: 'EventCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSentryCompatible: {
      displayName: 'IsSentryCompatible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issueCount: {
      displayName: 'IssueCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    issueGroupId: {
      displayName: 'IssueGroupId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Generate a Sentry-compatible JSON and envelope export bundle from triaged IssueGroups, producing a new ExportBundle record.
   */
  export interface Params {
    readonly bundleId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSentryCompatible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issueCount: ActionParam.PrimitiveType<'integer'>;

    readonly issueGroupId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a Sentry-compatible JSON and envelope export bundle from triaged IssueGroups, producing a new ExportBundle record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: exportSentryBundle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<exportSentryBundle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a Sentry-compatible JSON and envelope export bundle from triaged IssueGroups, producing a new ExportBundle record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bundleId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} eventCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} generatedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSentryCompatible]
 * @param {ActionParam.PrimitiveType<"integer">} issueCount
 * @param {ActionParam.PrimitiveType<"string">} [issueGroupId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface exportSentryBundle extends ActionDefinition<exportSentryBundle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'exportSentryBundle';
    description: 'Generate a Sentry-compatible JSON and envelope export bundle from triaged IssueGroups, producing a new ExportBundle record.';
    displayName: 'Export Sentry Bundle';
    modifiedEntities: {
      ExportBundle: {
        created: true;
        modified: false;
      };
    };
    parameters: exportSentryBundle.ParamsDefinition;
    rid: 'ri.action.export-sentry-bundle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'export-sentry-bundle';

    signatures: exportSentryBundle.Signatures;
  };
  apiName: 'exportSentryBundle';
  type: 'action';
  unsanitizedApiName: 'export-sentry-bundle';
  osdkMetadata: typeof $osdkMetadata;
}

export const exportSentryBundle: exportSentryBundle = {
  apiName: 'exportSentryBundle',
  type: 'action',
  unsanitizedApiName: 'export-sentry-bundle',
  osdkMetadata: $osdkMetadata,
};
