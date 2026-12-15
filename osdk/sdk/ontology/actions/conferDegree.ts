import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conferDegree {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conferralDate: {
      displayName: 'ConferralDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cumulativeGpa: {
      displayName: 'CumulativeGpa';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    degreeName: {
      displayName: 'DegreeName';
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
    isCeremonial: {
      displayName: 'IsCeremonial';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Records the conferral of a degree upon a graduate.
   */
  export interface Params {
    readonly conferralDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cumulativeGpa: ActionParam.PrimitiveType<'double'>;

    readonly degreeName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCeremonial?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the conferral of a degree upon a graduate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conferDegree.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conferDegree.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the conferral of a degree upon a graduate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} conferralDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} cumulativeGpa
 * @param {ActionParam.PrimitiveType<"string">} degreeName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCeremonial]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conferDegree extends ActionDefinition<conferDegree.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conferDegree';
    description: 'Records the conferral of a degree upon a graduate.';
    displayName: 'Confer Degree';
    modifiedEntities: {
      DegreeConferral: {
        created: true;
        modified: false;
      };
    };
    parameters: conferDegree.ParamsDefinition;
    rid: 'ri.action.confer-degree';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confer-degree';

    signatures: conferDegree.Signatures;
  };
  apiName: 'conferDegree';
  type: 'action';
  unsanitizedApiName: 'confer-degree';
  osdkMetadata: typeof $osdkMetadata;
}

export const conferDegree: conferDegree = {
  apiName: 'conferDegree',
  type: 'action',
  unsanitizedApiName: 'confer-degree',
  osdkMetadata: $osdkMetadata,
};
