import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace groupEventsIntoIssue {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bundleId: {
      displayName: 'BundleId';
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
    eventId: {
      displayName: 'EventId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    firstSeenAt: {
      displayName: 'FirstSeenAt';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issueId: {
      displayName: 'IssueId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastSeenAt: {
      displayName: 'LastSeenAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    title: {
      displayName: 'Title';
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
  };

  /**
   * Apply Sentry grouping logic to cluster related ErrorEvents into a new IssueGroup.
   */
  export interface Params {
    readonly bundleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventCount: ActionParam.PrimitiveType<'integer'>;

    readonly eventId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstSeenAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issueId: ActionParam.PrimitiveType<'string'>;

    readonly lastSeenAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply Sentry grouping logic to cluster related ErrorEvents into a new IssueGroup.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: groupEventsIntoIssue.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<groupEventsIntoIssue.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply Sentry grouping logic to cluster related ErrorEvents into a new IssueGroup.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bundleId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} eventCount
 * @param {ActionParam.PrimitiveType<"string">} [eventId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} firstSeenAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"string">} issueId
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSeenAt]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface groupEventsIntoIssue extends ActionDefinition<groupEventsIntoIssue.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'groupEventsIntoIssue';
    description: 'Apply Sentry grouping logic to cluster related ErrorEvents into a new IssueGroup.';
    displayName: 'Group Events Into Issue';
    modifiedEntities: {
      IssueGroup: {
        created: true;
        modified: false;
      };
    };
    parameters: groupEventsIntoIssue.ParamsDefinition;
    rid: 'ri.action.group-events-into-issue';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'group-events-into-issue';

    signatures: groupEventsIntoIssue.Signatures;
  };
  apiName: 'groupEventsIntoIssue';
  type: 'action';
  unsanitizedApiName: 'group-events-into-issue';
  osdkMetadata: typeof $osdkMetadata;
}

export const groupEventsIntoIssue: groupEventsIntoIssue = {
  apiName: 'groupEventsIntoIssue',
  type: 'action',
  unsanitizedApiName: 'group-events-into-issue',
  osdkMetadata: $osdkMetadata,
};
