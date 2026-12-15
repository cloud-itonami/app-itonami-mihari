import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triageIssue {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedLevel: {
      displayName: 'AssignedLevel';
      multiplicity: false;
      nullable: false;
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issueId: {
      displayName: 'IssueId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    triagedAt: {
      displayName: 'TriagedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    triageId: {
      displayName: 'TriageId';
      multiplicity: false;
      nullable: false;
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
    workflowState: {
      displayName: 'WorkflowState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Apply a triage decision (severity, workflow state) to an IssueGroup and record the TriageRecord.
   */
  export interface Params {
    readonly assignedLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issueId?: ActionParam.PrimitiveType<'string'> | null;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly triagedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly triageId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workflowState: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply a triage decision (severity, workflow state) to an IssueGroup and record the TriageRecord.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triageIssue.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triageIssue.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply a triage decision (severity, workflow state) to an IssueGroup and record the TriageRecord.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [issueId]
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"timestamp">} triagedAt
 * @param {ActionParam.PrimitiveType<"string">} triageId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workflowState
 */
export interface triageIssue extends ActionDefinition<triageIssue.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triageIssue';
    description: 'Apply a triage decision (severity, workflow state) to an IssueGroup and record the TriageRecord.';
    displayName: 'Triage Issue';
    modifiedEntities: {
      TriageRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: triageIssue.ParamsDefinition;
    rid: 'ri.action.triage-issue';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'triage-issue';

    signatures: triageIssue.Signatures;
  };
  apiName: 'triageIssue';
  type: 'action';
  unsanitizedApiName: 'triage-issue';
  osdkMetadata: typeof $osdkMetadata;
}

export const triageIssue: triageIssue = {
  apiName: 'triageIssue',
  type: 'action',
  unsanitizedApiName: 'triage-issue',
  osdkMetadata: $osdkMetadata,
};
