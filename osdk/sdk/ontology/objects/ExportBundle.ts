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

export namespace ExportBundle {
  export type PropertyKeys =
    | 'bundleId'
    | 'createdAt'
    | 'egressPermitted'
    | 'eventCount'
    | 'executionMode'
    | 'format'
    | 'generatedAt'
    | 'governanceStatus'
    | 'issueCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly issues: IssueGroup.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BundleId'
     */
    readonly bundleId: $PropType['string'];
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
     *   display name: 'EventCount'
     */
    readonly eventCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Format'
     */
    readonly format: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssueCount'
     */
    readonly issueCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ExportBundle, ExportBundle.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExportBundle.Props = keyof ExportBundle.Props,
  > = $Osdk.Instance<ExportBundle, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExportBundle.Props = keyof ExportBundle.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ExportBundle extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ExportBundle';
  primaryKeyApiName: 'bundleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ExportBundle.ObjectSet;
    props: ExportBundle.Props;
    linksType: ExportBundle.Links;
    strictProps: ExportBundle.StrictProps;
    requiredProps: 'bundleId';
    apiName: 'ExportBundle';
    description: 'A generated export containing issue listings and events in Sentry-compatible JSON and envelope format.';
    displayName: 'Export Bundle';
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
      issues: $ObjectMetadata.Link<IssueGroup, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bundleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BundleId'
       */
      bundleId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'EventCount'
       */
      eventCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Format'
       */
      format: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssueCount'
       */
      issueCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ExportBundle';
    status: 'ACTIVE';
    titleProperty: 'bundleId';
    type: 'object';
    visibility: undefined;
  };
}

export const ExportBundle = {
  type: 'object',
  apiName: 'ExportBundle',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bundleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ExportBundle',
  },
} satisfies ExportBundle & { internalDoNotUseMetadata: { rid: string } } as ExportBundle;
