export const REPO_FULL_NAME = "cloud-itonami/app-itonami-karute-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-karute-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.karuteactorhomecare" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKaruteActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Karute Actor Homecare Ontology" as const;
export const ONTOLOGY_SUMMARY = "A governance ontology for homecare actor operations, care episodes, and clinical record lifecycle management within the Karute platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/karute-actor-homecare-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PatientRecord": "entityId",
  "HomecareEpisode": "entityId",
  "CarePlan": "entityId",
  "HomeVisit": "entityId",
  "MedicationRequest": "entityId",
  "ClinicalObservation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-patient-record": {
    "objectType": "PatientRecord",
    "primaryKey": "entityId"
  },
  "open-homecare-episode": {
    "objectType": "HomecareEpisode",
    "primaryKey": "entityId"
  },
  "approve-care-plan": {
    "objectType": "CarePlan",
    "primaryKey": "entityId"
  },
  "record-home-visit": {
    "objectType": "HomeVisit",
    "primaryKey": "entityId"
  },
  "issue-medication-request": {
    "objectType": "MedicationRequest",
    "primaryKey": "entityId"
  },
  "flag-abnormal-observation": {
    "objectType": "ClinicalObservation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
