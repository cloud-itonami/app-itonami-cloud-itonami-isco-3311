import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitTradeConfirmation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    executionPrice: {
      displayName: 'ExecutionPrice';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSettled: {
      displayName: 'IsSettled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    securitySymbol: {
      displayName: 'SecuritySymbol';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settlementDate: {
      displayName: 'SettlementDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tradeIdentifier: {
      displayName: 'TradeIdentifier';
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
   * Commits a trade confirmation record after the actor pipeline reaches the :commit state with :ok? predicate satisfied.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly executionPrice?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSettled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly quantity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly securitySymbol: ActionParam.PrimitiveType<'string'>;

    readonly settlementDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly tradeIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commits a trade confirmation record after the actor pipeline reaches the :commit state with :ok? predicate satisfied.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitTradeConfirmation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitTradeConfirmation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commits a trade confirmation record after the actor pipeline reaches the :commit state with :ok? predicate satisfied.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [executionPrice]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSettled]
 * @param {ActionParam.PrimitiveType<"integer">} [quantity]
 * @param {ActionParam.PrimitiveType<"string">} securitySymbol
 * @param {ActionParam.PrimitiveType<"timestamp">} settlementDate
 * @param {ActionParam.PrimitiveType<"string">} tradeIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitTradeConfirmation extends ActionDefinition<commitTradeConfirmation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitTradeConfirmation';
    description: 'Commits a trade confirmation record after the actor pipeline reaches the :commit state with :ok? predicate satisfied.';
    displayName: 'Commit Trade Confirmation';
    modifiedEntities: {
      TradeConfirmation: {
        created: true;
        modified: false;
      };
    };
    parameters: commitTradeConfirmation.ParamsDefinition;
    rid: 'ri.action.commit-trade-confirmation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-trade-confirmation';

    signatures: commitTradeConfirmation.Signatures;
  };
  apiName: 'commitTradeConfirmation';
  type: 'action';
  unsanitizedApiName: 'commit-trade-confirmation';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitTradeConfirmation: commitTradeConfirmation = {
  apiName: 'commitTradeConfirmation',
  type: 'action',
  unsanitizedApiName: 'commit-trade-confirmation',
  osdkMetadata: $osdkMetadata,
};
