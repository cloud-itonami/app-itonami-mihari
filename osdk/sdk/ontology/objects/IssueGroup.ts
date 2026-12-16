import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ErrorEvent } from './ErrorEvent.js';
import type { TriageRecord } from './TriageRecord.js';
import type { GuestArtifact } from './GuestArtifact.js';
import type { ExportBundle } from './ExportBundle.js';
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

export namespace IssueGroup {
  export type PropertyKeys =
    | 'artifactId'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'eventId'
    | 'executionMode'
    | 'fingerprint'
    | 'firstSeenAt'
    | 'governanceStatus'
    | 'isResolved'
    | 'issueGroupId'
    | 'lastSeenAt'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'title'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly exportBundles: ExportBundle.ObjectSet;
    readonly memberEvents: $SingleLinkAccessor<ErrorEvent>;
    readonly triageRecords: TriageRecord.ObjectSet;
    readonly validatingArtifact: $SingleLinkAccessor<GuestArtifact>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactId'
     */
    readonly artifactId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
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
     *   display name: 'EventId'
     */
    readonly eventId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Fingerprint'
     */
    readonly fingerprint: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FirstSeenAt'
     */
    readonly firstSeenAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsResolved'
     */
    readonly isResolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssueGroupId'
     */
    readonly issueGroupId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LastSeenAt'
     */
    readonly lastSeenAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IssueGroup, IssueGroup.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IssueGroup.Props = keyof IssueGroup.Props,
  > = $Osdk.Instance<IssueGroup, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IssueGroup.Props = keyof IssueGroup.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IssueGroup extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IssueGroup';
  primaryKeyApiName: 'issueGroupId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IssueGroup.ObjectSet;
    props: IssueGroup.Props;
    linksType: IssueGroup.Links;
    strictProps: IssueGroup.StrictProps;
    requiredProps: 'issueGroupId';
    apiName: 'IssueGroup';
    description: "A group of error events sharing the same fingerprint, modeled after Sentry's issue grouping algorithm.";
    displayName: 'Issue Group';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      exportBundles: $ObjectMetadata.Link<ExportBundle, true>;
      memberEvents: $ObjectMetadata.Link<ErrorEvent, false>;
      triageRecords: $ObjectMetadata.Link<TriageRecord, true>;
      validatingArtifact: $ObjectMetadata.Link<GuestArtifact, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'issueGroupId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactId'
       */
      artifactId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EventId'
       */
      eventId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Fingerprint'
       */
      fingerprint: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FirstSeenAt'
       */
      firstSeenAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsResolved'
       */
      isResolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssueGroupId'
       */
      issueGroupId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSeenAt'
       */
      lastSeenAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.IssueGroup';
    status: 'ACTIVE';
    titleProperty: 'issueGroupId';
    type: 'object';
    visibility: undefined;
  };
}

export const IssueGroup = {
  type: 'object',
  apiName: 'IssueGroup',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'issueGroupId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IssueGroup',
  },
} satisfies IssueGroup & { internalDoNotUseMetadata: { rid: string } } as IssueGroup;
