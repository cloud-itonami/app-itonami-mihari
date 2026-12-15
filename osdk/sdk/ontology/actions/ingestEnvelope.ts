import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestEnvelope {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    byteLength: {
      displayName: 'ByteLength';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    envelopeId: {
      displayName: 'EnvelopeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sourceFormat: {
      displayName: 'SourceFormat';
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
   * Parse a Sentry-compatible envelope from file or API payload and create an ErrorEnvelope record with extracted events.
   */
  export interface Params {
    readonly artifactId?: ActionParam.PrimitiveType<'string'> | null;

    readonly byteLength: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId: ActionParam.PrimitiveType<'string'>;

    readonly eventCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly sourceFormat?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Parse a Sentry-compatible envelope from file or API payload and create an ErrorEnvelope record with extracted events.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestEnvelope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestEnvelope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Parse a Sentry-compatible envelope from file or API payload and create an ErrorEnvelope record with extracted events.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [artifactId]
 * @param {ActionParam.PrimitiveType<"integer">} byteLength
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} envelopeId
 * @param {ActionParam.PrimitiveType<"integer">} eventCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} ingestedAt
 * @param {ActionParam.PrimitiveType<"string">} [sourceFormat]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestEnvelope extends ActionDefinition<ingestEnvelope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestEnvelope';
    description: 'Parse a Sentry-compatible envelope from file or API payload and create an ErrorEnvelope record with extracted events.';
    displayName: 'Ingest Envelope';
    modifiedEntities: {
      ErrorEnvelope: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestEnvelope.ParamsDefinition;
    rid: 'ri.action.ingest-envelope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-envelope';

    signatures: ingestEnvelope.Signatures;
  };
  apiName: 'ingestEnvelope';
  type: 'action';
  unsanitizedApiName: 'ingest-envelope';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestEnvelope: ingestEnvelope = {
  apiName: 'ingestEnvelope',
  type: 'action',
  unsanitizedApiName: 'ingest-envelope',
  osdkMetadata: $osdkMetadata,
};
