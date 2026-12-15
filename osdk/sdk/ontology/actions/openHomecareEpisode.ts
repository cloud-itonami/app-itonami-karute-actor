import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openHomecareEpisode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caregiverId: {
      displayName: 'CaregiverId';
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
    endTimestamp: {
      displayName: 'EndTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    episodeStatus: {
      displayName: 'EpisodeStatus';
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
    startTimestamp: {
      displayName: 'StartTimestamp';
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
    visitCount: {
      displayName: 'VisitCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Initiates a new homecare episode for a patient, assigning a caregiver and setting the start timestamp.
   */
  export interface Params {
    readonly caregiverId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly episodeStatus: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly startTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visitCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new homecare episode for a patient, assigning a caregiver and setting the start timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openHomecareEpisode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openHomecareEpisode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new homecare episode for a patient, assigning a caregiver and setting the start timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [caregiverId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endTimestamp
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} episodeStatus
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} startTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [visitCount]
 */
export interface openHomecareEpisode extends ActionDefinition<openHomecareEpisode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openHomecareEpisode';
    description: 'Initiates a new homecare episode for a patient, assigning a caregiver and setting the start timestamp.';
    displayName: 'Open Homecare Episode';
    modifiedEntities: {
      HomecareEpisode: {
        created: true;
        modified: false;
      };
    };
    parameters: openHomecareEpisode.ParamsDefinition;
    rid: 'ri.action.open-homecare-episode';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-homecare-episode';

    signatures: openHomecareEpisode.Signatures;
  };
  apiName: 'openHomecareEpisode';
  type: 'action';
  unsanitizedApiName: 'open-homecare-episode';
  osdkMetadata: typeof $osdkMetadata;
}

export const openHomecareEpisode: openHomecareEpisode = {
  apiName: 'openHomecareEpisode',
  type: 'action',
  unsanitizedApiName: 'open-homecare-episode',
  osdkMetadata: $osdkMetadata,
};
