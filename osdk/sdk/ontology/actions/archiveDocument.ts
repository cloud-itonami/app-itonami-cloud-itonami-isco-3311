import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace archiveDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    archiveLocation: {
      displayName: 'ArchiveLocation';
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
    documentHash: {
      displayName: 'DocumentHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isRetrievable: {
      displayName: 'IsRetrievable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    retentionUntil: {
      displayName: 'RetentionUntil';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Moves a document into the secure archival robot storage with integrity hash verification.
   */
  export interface Params {
    readonly archiveLocation: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentHash: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRetrievable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly retentionUntil: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Moves a document into the secure archival robot storage with integrity hash verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: archiveDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<archiveDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Moves a document into the secure archival robot storage with integrity hash verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} archiveLocation
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} documentHash
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRetrievable]
 * @param {ActionParam.PrimitiveType<"timestamp">} retentionUntil
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface archiveDocument extends ActionDefinition<archiveDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'archiveDocument';
    description: 'Moves a document into the secure archival robot storage with integrity hash verification.';
    displayName: 'Archive Document';
    modifiedEntities: {
      ArchivalDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: archiveDocument.ParamsDefinition;
    rid: 'ri.action.archive-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'archive-document';

    signatures: archiveDocument.Signatures;
  };
  apiName: 'archiveDocument';
  type: 'action';
  unsanitizedApiName: 'archive-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const archiveDocument: archiveDocument = {
  apiName: 'archiveDocument',
  type: 'action',
  unsanitizedApiName: 'archive-document',
  osdkMetadata: $osdkMetadata,
};
