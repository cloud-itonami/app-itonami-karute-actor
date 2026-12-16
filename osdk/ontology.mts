import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPatientRecord = defineObject({
  apiName: "PatientRecord",
  displayName: "Patient Record",
  pluralDisplayName: "Patient Records",
  description: "Canonical patient identity record with demographic and clinical registration data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    dateOfBirth: ts(),
    registrationDate: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarePlan = defineObject({
  apiName: "CarePlan",
  displayName: "Care Plan",
  pluralDisplayName: "Care Plans",
  description: "Structured care plan governing homecare delivery for a patient.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planTitle: str(),
    status: str(),
    createdDate: ts(),
    reviewDate: ts(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClinicalObservation = defineObject({
  apiName: "ClinicalObservation",
  displayName: "Clinical Observation",
  pluralDisplayName: "Clinical Observations",
  description: "Point-in-time clinical measurement or finding recorded during care.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationCode: str(),
    valueNumber: dbl(),
    valueUnit: str(),
    observedAt: ts(),
    isAbnormal: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMedicationRequest = defineObject({
  apiName: "MedicationRequest",
  displayName: "Medication Request",
  pluralDisplayName: "Medication Requests",
  description: "Prescription or medication order issued under a care plan.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    medicationCode: str(),
    dosageAmount: dbl(),
    dosageUnit: str(),
    issuedAt: ts(),
    isDispensed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHomeVisit = defineObject({
  apiName: "HomeVisit",
  displayName: "Home Visit",
  pluralDisplayName: "Home Visits",
  description: "Record of a clinical visit conducted at the patient's residence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    visitType: str(),
    visitDate: ts(),
    durationMinutes: int(),
    visitSummary: str(),
    isCompleted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHomecareEpisode = defineObject({
  apiName: "HomecareEpisode",
  displayName: "Homecare Episode",
  pluralDisplayName: "Homecare Episodes",
  description: "A bounded episode of homecare delivery encompassing visits, observations, and medication management.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    episodeTitle: str(),
    startDate: ts(),
    endDate: ts(),
    isActive: bool(),
    governanceMode: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCarePlanForPatient = defineLink({
  apiName: "carePlanForPatient",
  one: {
    object: objCarePlan,
    metadata: {
      apiName: "carePlans",
      displayName: "carePlans",
      pluralDisplayName: "carePlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatientRecord,
    metadata: {
      apiName: "patient",
      displayName: "patient",
      pluralDisplayName: "patient",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservationForCarePlan = defineLink({
  apiName: "observationForCarePlan",
  one: {
    object: objClinicalObservation,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarePlan,
    metadata: {
      apiName: "carePlan",
      displayName: "carePlan",
      pluralDisplayName: "carePlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMedicationRequestForCarePlan = defineLink({
  apiName: "medicationRequestForCarePlan",
  one: {
    object: objMedicationRequest,
    metadata: {
      apiName: "medicationRequests",
      displayName: "medicationRequests",
      pluralDisplayName: "medicationRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarePlan,
    metadata: {
      apiName: "carePlanRef3",
      displayName: "carePlanRef3",
      pluralDisplayName: "carePlanRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHomeVisitForEpisode = defineLink({
  apiName: "homeVisitForEpisode",
  one: {
    object: objHomeVisit,
    metadata: {
      apiName: "homeVisits",
      displayName: "homeVisits",
      pluralDisplayName: "homeVisits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHomecareEpisode,
    metadata: {
      apiName: "episode",
      displayName: "episode",
      pluralDisplayName: "episode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEpisodeForPatient = defineLink({
  apiName: "episodeForPatient",
  one: {
    object: objHomecareEpisode,
    metadata: {
      apiName: "episodes",
      displayName: "episodes",
      pluralDisplayName: "episodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatientRecord,
    metadata: {
      apiName: "patientRef5",
      displayName: "patientRef5",
      pluralDisplayName: "patientRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "karuteActorHomecareToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "karuteActorHomecareGovernedRecords",
      displayName: "karuteActorHomecareGovernedRecords",
      pluralDisplayName: "karuteActorHomecareGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatientRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "karuteActorHomecareToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "karuteActorHomecareDomainItems",
      displayName: "karuteActorHomecareDomainItems",
      pluralDisplayName: "karuteActorHomecareDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatientRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterPatientRecord = defineCreateObjectAction({
  objectType: objPatientRecord,
  apiName: "register-patient-record",
  displayName: "Register Patient Record",
  description: "Creates a new patient record with validated demographic data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    givenName: reqStr(),
    familyName: reqStr(),
    dateOfBirth: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveCarePlan = defineCreateObjectAction({
  objectType: objCarePlan,
  apiName: "approve-care-plan",
  displayName: "Approve Care Plan",
  description: "Transitions a care plan from draft to active status with governance approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planTitle: reqStr(),
    status: reqStr(),
    createdDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagAbnormalObservation = defineCreateObjectAction({
  objectType: objClinicalObservation,
  apiName: "flag-abnormal-observation",
  displayName: "Flag Abnormal Observation",
  description: "Marks a clinical observation as abnormal and triggers review workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationCode: reqStr(),
    valueNumber: reqDbl(),
    valueUnit: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueMedicationRequest = defineCreateObjectAction({
  objectType: objMedicationRequest,
  apiName: "issue-medication-request",
  displayName: "Issue Medication Request",
  description: "Creates a new medication request linked to an approved care plan.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    medicationCode: reqStr(),
    dosageAmount: reqDbl(),
    dosageUnit: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenHomecareEpisode = defineCreateObjectAction({
  objectType: objHomecareEpisode,
  apiName: "open-homecare-episode",
  displayName: "Open Homecare Episode",
  description: "Initiates a new homecare episode for a patient under active governance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    episodeTitle: reqStr(),
    startDate: reqTs(),
    endDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHomeVisit = defineCreateObjectAction({
  objectType: objHomeVisit,
  apiName: "record-home-visit",
  displayName: "Record Home Visit",
  description: "Logs a completed home visit with duration and clinical summary.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    visitType: reqStr(),
    visitDate: reqTs(),
    durationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
