export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8530" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-853-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.highereducationisic8530" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8530" as const;
export const ONTOLOGY_DISPLAY_NAME = "Higher Education Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8530 higher-education operations covering enrollment intake, accreditation assessment, academic-integrity screening, grade finalization, and degree conferral." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/higher-education-isic-8530-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EnrollmentIntake": "entityId",
  "AccreditationAssessment": "entityId",
  "AcademicIntegrityScreening": "entityId",
  "GradeFinalization": "entityId",
  "DegreeConferral": "entityId",
  "GovernancePolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-enrollment-intake": {
    "objectType": "EnrollmentIntake",
    "primaryKey": "entityId"
  },
  "conduct-accreditation-assessment": {
    "objectType": "AccreditationAssessment",
    "primaryKey": "entityId"
  },
  "resolve-integrity-screening": {
    "objectType": "AcademicIntegrityScreening",
    "primaryKey": "entityId"
  },
  "finalize-grade": {
    "objectType": "GradeFinalization",
    "primaryKey": "entityId"
  },
  "confer-degree": {
    "objectType": "DegreeConferral",
    "primaryKey": "entityId"
  },
  "activate-governance-policy": {
    "objectType": "GovernancePolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
