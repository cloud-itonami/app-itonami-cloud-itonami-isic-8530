import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitEnrollmentIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    academicStandingScore: {
      displayName: 'AcademicStandingScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    applicantName: {
      displayName: 'ApplicantName';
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
    isProvisional: {
      displayName: 'IsProvisional';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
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
   * Creates a new enrollment intake record for an applicant.
   */
  export interface Params {
    readonly academicStandingScore: ActionParam.PrimitiveType<'double'>;

    readonly applicantName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProvisional?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly submissionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new enrollment intake record for an applicant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitEnrollmentIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitEnrollmentIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new enrollment intake record for an applicant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} academicStandingScore
 * @param {ActionParam.PrimitiveType<"string">} applicantName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProvisional]
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitEnrollmentIntake extends ActionDefinition<submitEnrollmentIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitEnrollmentIntake';
    description: 'Creates a new enrollment intake record for an applicant.';
    displayName: 'Submit Enrollment Intake';
    modifiedEntities: {
      EnrollmentIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: submitEnrollmentIntake.ParamsDefinition;
    rid: 'ri.action.submit-enrollment-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-enrollment-intake';

    signatures: submitEnrollmentIntake.Signatures;
  };
  apiName: 'submitEnrollmentIntake';
  type: 'action';
  unsanitizedApiName: 'submit-enrollment-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitEnrollmentIntake: submitEnrollmentIntake = {
  apiName: 'submitEnrollmentIntake',
  type: 'action',
  unsanitizedApiName: 'submit-enrollment-intake',
  osdkMetadata: $osdkMetadata,
};
