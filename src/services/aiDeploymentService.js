// src/services/aiDeploymentService.js
import { jumpRecordService } from './jumpRecordService';
import { recommendDeploymentAltitude } from '../ai/aiClient';

/**
 * Returns a recommended deployment altitude based on the provided payload.
 * payload: { speed, aircraft, jumpType, systemType }
 */
export const getDeploymentRecommendation = async (payload) => {
  // We could optionally use historic data, but the mock client handles it.
  const recommendation = await recommendDeploymentAltitude(payload);
  return recommendation; // numeric altitude in feet
};
