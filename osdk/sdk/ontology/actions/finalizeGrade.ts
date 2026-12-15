import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeGrade {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    courseCode: {
      displayName: 'CourseCode';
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
    finalGrade: {
      displayName: 'FinalGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    finalizationTimestamp: {
      displayName: 'FinalizationTimestamp';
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
    isLocked: {
      displayName: 'IsLocked';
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
   * Locks and finalizes a student's grade for a course.
   */
  export interface Params {
    readonly courseCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalGrade: ActionParam.PrimitiveType<'string'>;

    readonly finalizationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Locks and finalizes a student's grade for a course.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeGrade.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeGrade.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Locks and finalizes a student's grade for a course.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} courseCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} finalGrade
 * @param {ActionParam.PrimitiveType<"timestamp">} finalizationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLocked]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeGrade extends ActionDefinition<finalizeGrade.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeGrade';
    description: "Locks and finalizes a student's grade for a course.";
    displayName: 'Finalize Grade';
    modifiedEntities: {
      GradeFinalization: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeGrade.ParamsDefinition;
    rid: 'ri.action.finalize-grade';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-grade';

    signatures: finalizeGrade.Signatures;
  };
  apiName: 'finalizeGrade';
  type: 'action';
  unsanitizedApiName: 'finalize-grade';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeGrade: finalizeGrade = {
  apiName: 'finalizeGrade',
  type: 'action',
  unsanitizedApiName: 'finalize-grade',
  osdkMetadata: $osdkMetadata,
};
