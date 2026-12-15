import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IssueGroup } from './IssueGroup.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TriageRecord {
  export type PropertyKeys =
    | 'assignedLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'issueId'
    | 'notes'
    | 'triagedAt'
    | 'triageId'
    | 'updatedAt'
    | 'validationDigest'
    | 'workflowState';

  export interface Links {
    readonly issue: $SingleLinkAccessor<IssueGroup>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignedLevel'
     */
    readonly assignedLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssueId'
     */
    readonly issueId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Notes'
     */
    readonly notes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TriagedAt'
     */
    readonly triagedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TriageId'
     */
    readonly triageId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkflowState'
     */
    readonly workflowState: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TriageRecord, TriageRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TriageRecord.Props = keyof TriageRecord.Props,
  > = $Osdk.Instance<TriageRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TriageRecord.Props = keyof TriageRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TriageRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TriageRecord';
  primaryKeyApiName: 'triageId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TriageRecord.ObjectSet;
    props: TriageRecord.Props;
    linksType: TriageRecord.Links;
    strictProps: TriageRecord.StrictProps;
    requiredProps: 'triageId';
    apiName: 'TriageRecord';
    description: 'A triage decision applied to an issue group, recording severity and workflow state.';
    displayName: 'Triage Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      issue: $ObjectMetadata.Link<IssueGroup, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'triageId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignedLevel'
       */
      assignedLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssueId'
       */
      issueId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Notes'
       */
      notes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TriagedAt'
       */
      triagedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TriageId'
       */
      triageId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkflowState'
       */
      workflowState: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TriageRecord';
    status: 'ACTIVE';
    titleProperty: 'triageId';
    type: 'object';
    visibility: undefined;
  };
}

export const TriageRecord = {
  type: 'object',
  apiName: 'TriageRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'triageId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TriageRecord',
  },
} satisfies TriageRecord & { internalDoNotUseMetadata: { rid: string } } as TriageRecord;
