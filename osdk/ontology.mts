import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8530 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEnrollmentIntake = defineObject({
  apiName: "EnrollmentIntake",
  displayName: "Enrollment Intake",
  pluralDisplayName: "Enrollment Intakes",
  description: "A student enrollment application record within the higher-education admission pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantName: str(),
    submissionTimestamp: ts(),
    academicStandingScore: dbl(),
    isProvisional: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAccreditationAssessment = defineObject({
  apiName: "AccreditationAssessment",
  displayName: "Accreditation Assessment",
  pluralDisplayName: "Accreditation Assessments",
  description: "Jurisdictional accreditation evaluation for an institution or program.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    assessmentDate: ts(),
    complianceScore: dbl(),
    isAccredited: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAcademicIntegrityScreening = defineObject({
  apiName: "AcademicIntegrityScreening",
  displayName: "Academic Integrity Screening",
  pluralDisplayName: "Academic Integrity Screenings",
  description: "Screening record for academic integrity violations or concerns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    violationType: str(),
    screeningTimestamp: ts(),
    severityLevel: int(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGradeFinalization = defineObject({
  apiName: "GradeFinalization",
  displayName: "Grade Finalization",
  pluralDisplayName: "Grade Finalizations",
  description: "Record of grade finalization for a student's coursework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    courseCode: str(),
    finalGrade: str(),
    finalizationTimestamp: ts(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDegreeConferral = defineObject({
  apiName: "DegreeConferral",
  displayName: "Degree Conferral",
  pluralDisplayName: "Degree Conferrals",
  description: "Record of a degree being conferred upon a graduate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    degreeName: str(),
    conferralDate: ts(),
    cumulativeGpa: dbl(),
    isCeremonial: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernancePolicy = defineObject({
  apiName: "GovernancePolicy",
  displayName: "Governance Policy",
  pluralDisplayName: "Governance Policys",
  description: "Academic integrity governance policy governing institutional operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEnrollmentToAccreditation = defineLink({
  apiName: "enrollmentToAccreditation",
  one: {
    object: objEnrollmentIntake,
    metadata: {
      apiName: "accreditationAssessments",
      displayName: "accreditationAssessments",
      pluralDisplayName: "accreditationAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAccreditationAssessment,
    metadata: {
      apiName: "enrollmentIntakes",
      displayName: "enrollmentIntakes",
      pluralDisplayName: "enrollmentIntakes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEnrollmentToIntegrityScreening = defineLink({
  apiName: "enrollmentToIntegrityScreening",
  one: {
    object: objEnrollmentIntake,
    metadata: {
      apiName: "integrityScreenings",
      displayName: "integrityScreenings",
      pluralDisplayName: "integrityScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAcademicIntegrityScreening,
    metadata: {
      apiName: "enrollmentIntakes",
      displayName: "enrollmentIntakes",
      pluralDisplayName: "enrollmentIntakes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntegrityScreeningToGradeFinalization = defineLink({
  apiName: "integrityScreeningToGradeFinalization",
  one: {
    object: objAcademicIntegrityScreening,
    metadata: {
      apiName: "gradeFinalizations",
      displayName: "gradeFinalizations",
      pluralDisplayName: "gradeFinalizations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGradeFinalization,
    metadata: {
      apiName: "integrityScreenings",
      displayName: "integrityScreenings",
      pluralDisplayName: "integrityScreenings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGradeFinalizationToDegreeConferral = defineLink({
  apiName: "gradeFinalizationToDegreeConferral",
  one: {
    object: objGradeFinalization,
    metadata: {
      apiName: "degreeConferrals",
      displayName: "degreeConferrals",
      pluralDisplayName: "degreeConferrals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDegreeConferral,
    metadata: {
      apiName: "gradeFinalizations",
      displayName: "gradeFinalizations",
      pluralDisplayName: "gradeFinalizations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernancePolicyToAccreditation = defineLink({
  apiName: "governancePolicyToAccreditation",
  one: {
    object: objGovernancePolicy,
    metadata: {
      apiName: "accreditationAssessments",
      displayName: "accreditationAssessments",
      pluralDisplayName: "accreditationAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAccreditationAssessment,
    metadata: {
      apiName: "governancePolicies",
      displayName: "governancePolicies",
      pluralDisplayName: "governancePolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitEnrollmentIntake = defineCreateObjectAction({
  objectType: objEnrollmentIntake,
  apiName: "submit-enrollment-intake",
  displayName: "Submit Enrollment Intake",
  description: "Creates a new enrollment intake record for an applicant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    submissionTimestamp: reqTs(),
    academicStandingScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductAccreditationAssessment = defineCreateObjectAction({
  objectType: objAccreditationAssessment,
  apiName: "conduct-accreditation-assessment",
  displayName: "Conduct Accreditation Assessment",
  description: "Initiates or completes a jurisdictional accreditation assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    assessmentDate: reqTs(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveIntegrityScreening = defineCreateObjectAction({
  objectType: objAcademicIntegrityScreening,
  apiName: "resolve-integrity-screening",
  displayName: "Resolve Integrity Screening",
  description: "Marks an academic integrity screening as resolved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    violationType: reqStr(),
    screeningTimestamp: reqTs(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeGrade = defineCreateObjectAction({
  objectType: objGradeFinalization,
  apiName: "finalize-grade",
  displayName: "Finalize Grade",
  description: "Locks and finalizes a student's grade for a course.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    courseCode: reqStr(),
    finalGrade: reqStr(),
    finalizationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConferDegree = defineCreateObjectAction({
  objectType: objDegreeConferral,
  apiName: "confer-degree",
  displayName: "Confer Degree",
  description: "Records the conferral of a degree upon a graduate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    degreeName: reqStr(),
    conferralDate: reqTs(),
    cumulativeGpa: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernancePolicy = defineCreateObjectAction({
  objectType: objGovernancePolicy,
  apiName: "activate-governance-policy",
  displayName: "Activate Governance Policy",
  description: "Activates a governance policy for institutional application.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    effectiveDate: reqTs(),
    revisionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
