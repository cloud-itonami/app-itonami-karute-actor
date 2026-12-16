<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-karute-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-karute-actor-v1`
- **Display Name**: Karute Actor Homecare Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `karuteActorHomecareToRepositoryAnchor` -> `gov.RepositoryAnchor`, `karuteActorHomecareToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PatientRecord` (PK: `entityId`) — Canonical patient identity record with demographic and clinical registration data.
- `CarePlan` (PK: `entityId`) — Structured care plan governing homecare delivery for a patient.
- `ClinicalObservation` (PK: `entityId`) — Point-in-time clinical measurement or finding recorded during care.
- `MedicationRequest` (PK: `entityId`) — Prescription or medication order issued under a care plan.
- `HomeVisit` (PK: `entityId`) — Record of a clinical visit conducted at the patient's residence.
- `HomecareEpisode` (PK: `entityId`) — A bounded episode of homecare delivery encompassing visits, observations, and medication management.
