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
  description: "Common governed interface for cloud-itonami/app-itonami-karute-actor under ADR-2608130100 and ADR-0093.",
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

export const objPatientRecord = defineObject({
  apiName: "PatientRecord",
  displayName: "Patient Record",
  pluralDisplayName: "Patient Records",
  description: "A registered patient entity within the homecare system, representing the individual receiving care services.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    dateOfBirth: ts(),
    registrationTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHomecareEpisode = defineObject({
  apiName: "HomecareEpisode",
  displayName: "Homecare Episode",
  pluralDisplayName: "Homecare Episodes",
  description: "A bounded episode of homecare delivery, linking a patient to a defined period of service provision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    episodeStatus: str(),
    startTimestamp: ts(),
    endTimestamp: ts(),
    caregiverId: str(),
    visitCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarePlan = defineObject({
  apiName: "CarePlan",
  displayName: "Care Plan",
  pluralDisplayName: "Care Plans",
  description: "A structured care plan document outlining the intended care interventions and goals for a patient.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planTitle: str(),
    goalCount: int(),
    reviewTimestamp: ts(),
    isApproved: bool(),
    priorityLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHomeVisit = defineObject({
  apiName: "HomeVisit",
  displayName: "Home Visit",
  pluralDisplayName: "Home Visits",
  description: "A record of a single caregiver visit to a patient's residence during a homecare episode.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    visitTimestamp: ts(),
    durationMinutes: int(),
    visitType: str(),
    notesSummary: str(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMedicationRequest = defineObject({
  apiName: "MedicationRequest",
  displayName: "Medication Request",
  pluralDisplayName: "Medication Requests",
  description: "A clinical order for medication dispensing associated with a patient's care plan.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    medicationName: str(),
    dosageAmount: dbl(),
    frequencyPerDay: int(),
    issuedTimestamp: ts(),
    isDispensed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClinicalObservation = defineObject({
  apiName: "ClinicalObservation",
  displayName: "Clinical Observation",
  pluralDisplayName: "Clinical Observations",
  description: "A recorded clinical observation or vital sign measurement captured during a home visit or encounter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationType: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    recordedTimestamp: ts(),
    isAbnormal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPatientHasHomecareEpisode = defineLink({
  apiName: "patientHasHomecareEpisode",
  one: {
    object: objPatientRecord,
    metadata: {
      apiName: "homecareEpisodes",
      displayName: "homecareEpisodes",
      pluralDisplayName: "homecareEpisodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHomecareEpisode,
    metadata: {
      apiName: "patientRecord",
      displayName: "patientRecord",
      pluralDisplayName: "patientRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHomecareEpisodeHasCarePlan = defineLink({
  apiName: "homecareEpisodeHasCarePlan",
  one: {
    object: objHomecareEpisode,
    metadata: {
      apiName: "carePlans",
      displayName: "carePlans",
      pluralDisplayName: "carePlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarePlan,
    metadata: {
      apiName: "homecareEpisode",
      displayName: "homecareEpisode",
      pluralDisplayName: "homecareEpisode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHomecareEpisodeHasHomeVisit = defineLink({
  apiName: "homecareEpisodeHasHomeVisit",
  one: {
    object: objHomecareEpisode,
    metadata: {
      apiName: "homeVisits",
      displayName: "homeVisits",
      pluralDisplayName: "homeVisits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHomeVisit,
    metadata: {
      apiName: "homecareEpisode",
      displayName: "homecareEpisode",
      pluralDisplayName: "homecareEpisode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCarePlanHasMedicationRequest = defineLink({
  apiName: "carePlanHasMedicationRequest",
  one: {
    object: objCarePlan,
    metadata: {
      apiName: "medicationRequests",
      displayName: "medicationRequests",
      pluralDisplayName: "medicationRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMedicationRequest,
    metadata: {
      apiName: "carePlan",
      displayName: "carePlan",
      pluralDisplayName: "carePlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHomeVisitHasClinicalObservation = defineLink({
  apiName: "homeVisitHasClinicalObservation",
  one: {
    object: objHomeVisit,
    metadata: {
      apiName: "clinicalObservations",
      displayName: "clinicalObservations",
      pluralDisplayName: "clinicalObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClinicalObservation,
    metadata: {
      apiName: "homeVisit",
      displayName: "homeVisit",
      pluralDisplayName: "homeVisit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterPatientRecord = defineCreateObjectAction({
  objectType: objPatientRecord,
  apiName: "register-patient-record",
  displayName: "Register Patient Record",
  description: "Creates a new patient record in the ontology with initial registration metadata and activates the record.",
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

export const actionOpenHomecareEpisode = defineCreateObjectAction({
  objectType: objHomecareEpisode,
  apiName: "open-homecare-episode",
  displayName: "Open Homecare Episode",
  description: "Initiates a new homecare episode for a patient, assigning a caregiver and setting the start timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    episodeStatus: reqStr(),
    startTimestamp: reqTs(),
    endTimestamp: reqTs(),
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
  description: "Formally approves a care plan, setting the isApproved flag to true and recording the approval timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planTitle: reqStr(),
    goalCount: reqInt(),
    reviewTimestamp: reqTs(),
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
  description: "Logs a completed home visit with duration, type, and notes summary against the active homecare episode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    visitTimestamp: reqTs(),
    durationMinutes: reqInt(),
    visitType: reqStr(),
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
  description: "Creates a new medication request linked to a care plan with dosage, frequency, and issuance details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    medicationName: reqStr(),
    dosageAmount: reqDbl(),
    frequencyPerDay: reqInt(),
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
  description: "Marks a clinical observation as abnormal, triggering review workflows for the associated care plan.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationType: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
