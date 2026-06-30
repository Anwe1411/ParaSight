/**
 * Firestore normalization utilities
 * Handles mixed PascalCase/camelCase field naming conventions
 * Prevents undefined/null crashes in React components
 */

export const normalizeJumpRecord = (doc) => {
  if (!doc) return null;
  
  return {
    id: doc.id || doc.ID || '',
    slNo: Number(doc.slNo || doc.SlNo || 0),
    jumperName: doc.jumperName || doc.JumperName || 'Unknown Jumper',
    agencyBelonging: doc.agencyBelonging || doc.AgencyBelonging || 'Unknown',
    aircraft: doc.aircraft || doc.Aircraft || 'Unknown',
    jumpDate: doc.jumpDate || doc.JumpDate || '',
    jumpCount: Number(doc.jumpCount || doc.JumpCount || 0),
    jumpType: (doc.jumpType || doc.JumpType || 'Night Jump') === 'Static Line' ? 'Night Jump' : (doc.jumpType || doc.JumpType || 'Night Jump'),
    dropAltitude: Number(doc.dropAltitude || doc.DropAltitude || 0),
    deploymentAltitude: Number(doc.deploymentAltitude || doc.DeploymentAltitude || 0),
    speed: Number(doc.speed || doc.Speed || 0),
    parachuteSystem: doc.parachuteSystem || doc.ParachuteSystem || 'Unknown',
    systemType: doc.systemType || doc.SystemType || 'MCPS'
  };
};

export const normalizeJumpRecords = (docs) => {
  return (docs || []).map(normalizeJumpRecord);
};
