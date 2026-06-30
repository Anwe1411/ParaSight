// src/services/aiSafetyService.js
import { jumpRecordService } from './jumpRecordService';
import { analyzeSafety } from '../ai/aiClient';

export const getSafetyWarnings = async (systemType) => {
  const all = await jumpRecordService.getAll();
  const filtered = all.filter((r) => r.systemType === systemType);
  const warnings = await analyzeSafety(filtered);
  return warnings; // [{id, warnings: []}]
};
