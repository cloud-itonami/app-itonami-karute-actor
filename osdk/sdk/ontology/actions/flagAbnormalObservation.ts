import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagAbnormalObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    isAbnormal: {
      displayName: 'IsAbnormal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observationCode: {
      displayName: 'ObservationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    valueNumber: {
      displayName: 'ValueNumber';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    valueUnit: {
      displayName: 'ValueUnit';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a clinical observation as abnormal and triggers review workflow.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAbnormal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observationCode: ActionParam.PrimitiveType<'string'>;

    readonly observedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly valueNumber: ActionParam.PrimitiveType<'double'>;

    readonly valueUnit: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a clinical observation as abnormal and triggers review workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagAbnormalObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagAbnormalObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a clinical observation as abnormal and triggers review workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAbnormal]
 * @param {ActionParam.PrimitiveType<"string">} observationCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [observedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} valueNumber
 * @param {ActionParam.PrimitiveType<"string">} valueUnit
 */
export interface flagAbnormalObservation extends ActionDefinition<flagAbnormalObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagAbnormalObservation';
    description: 'Marks a clinical observation as abnormal and triggers review workflow.';
    displayName: 'Flag Abnormal Observation';
    modifiedEntities: {
      ClinicalObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: flagAbnormalObservation.ParamsDefinition;
    rid: 'ri.action.flag-abnormal-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-abnormal-observation';

    signatures: flagAbnormalObservation.Signatures;
  };
  apiName: 'flagAbnormalObservation';
  type: 'action';
  unsanitizedApiName: 'flag-abnormal-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagAbnormalObservation: flagAbnormalObservation = {
  apiName: 'flagAbnormalObservation',
  type: 'action',
  unsanitizedApiName: 'flag-abnormal-observation',
  osdkMetadata: $osdkMetadata,
};
