export const REPO_FULL_NAME = "cloud-itonami/app-itonami-karute-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-karute-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.karuteactorhomecare" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKaruteActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Karute Actor Homecare Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for homecare patient records, care plans, clinical observations, medication requests, and home visits within the Karute Actor platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "karuteActorHomecareToRepositoryAnchor",
    "fromObject": "PatientRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "karuteActorHomecareToCanonicalParent",
    "fromObject": "PatientRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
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
  "CarePlan": "entityId",
  "ClinicalObservation": "entityId",
  "MedicationRequest": "entityId",
  "HomeVisit": "entityId",
  "HomecareEpisode": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-patient-record": {
    "objectType": "PatientRecord",
    "primaryKey": "entityId"
  },
  "approve-care-plan": {
    "objectType": "CarePlan",
    "primaryKey": "entityId"
  },
  "flag-abnormal-observation": {
    "objectType": "ClinicalObservation",
    "primaryKey": "entityId"
  },
  "issue-medication-request": {
    "objectType": "MedicationRequest",
    "primaryKey": "entityId"
  },
  "open-homecare-episode": {
    "objectType": "HomecareEpisode",
    "primaryKey": "entityId"
  },
  "record-home-visit": {
    "objectType": "HomeVisit",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
