import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviseRuleProvision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorCommittee: {
      displayName: 'AuthorCommittee';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    changeSummary: {
      displayName: 'ChangeSummary';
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
    revisionDate: {
      displayName: 'RevisionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    revisionNumber: {
      displayName: 'RevisionNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Appends a new revision entry to a rule's revision history.
   */
  export interface Params {
    readonly authorCommittee?: ActionParam.PrimitiveType<'string'> | null;

    readonly changeSummary: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly revisionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly revisionNumber: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new revision entry to a rule's revision history.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviseRuleProvision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviseRuleProvision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new revision entry to a rule's revision history.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [authorCommittee]
 * @param {ActionParam.PrimitiveType<"string">} changeSummary
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} revisionDate
 * @param {ActionParam.PrimitiveType<"integer">} revisionNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviseRuleProvision extends ActionDefinition<reviseRuleProvision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviseRuleProvision';
    description: "Appends a new revision entry to a rule's revision history.";
    displayName: 'Revise Rule Provision';
    modifiedEntities: {
      RuleRevisionHistory: {
        created: true;
        modified: false;
      };
    };
    parameters: reviseRuleProvision.ParamsDefinition;
    rid: 'ri.action.revise-rule-provision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revise-rule-provision';

    signatures: reviseRuleProvision.Signatures;
  };
  apiName: 'reviseRuleProvision';
  type: 'action';
  unsanitizedApiName: 'revise-rule-provision';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviseRuleProvision: reviseRuleProvision = {
  apiName: 'reviseRuleProvision',
  type: 'action',
  unsanitizedApiName: 'revise-rule-provision',
  osdkMetadata: $osdkMetadata,
};
