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
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    observationType: {
      displayName: 'ObservationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedTimestamp: {
      displayName: 'RecordedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Marks a clinical observation as abnormal, triggering review workflows for the associated care plan.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAbnormal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredValue: ActionParam.PrimitiveType<'double'>;

    readonly observationType: ActionParam.PrimitiveType<'string'>;

    readonly recordedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly unitOfMeasure: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a clinical observation as abnormal, triggering review workflows for the associated care plan.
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
 * Marks a clinical observation as abnormal, triggering review workflows for the associated care plan.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAbnormal]
 * @param {ActionParam.PrimitiveType<"double">} measuredValue
 * @param {ActionParam.PrimitiveType<"string">} observationType
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} unitOfMeasure
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagAbnormalObservation extends ActionDefinition<flagAbnormalObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagAbnormalObservation';
    description: 'Marks a clinical observation as abnormal, triggering review workflows for the associated care plan.';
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
