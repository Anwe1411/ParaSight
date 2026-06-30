/*
 * AI Client - mock implementation for safety analysis, deployment recommendation, and chat.
 * This file abstracts AI calls so that later we can replace with Gemini/OpenAI providers.
 */

export const analyzeSafety = async (records) => {
  // Simple heuristics for unsafe patterns.
  const warnings = [];
  records.forEach((r) => {
    const recWarnings = [];
    if (r.speed && r.speed > 150) recWarnings.push('High speed');
    if (r.dropAltitude && r.dropAltitude > 30000) recWarnings.push('High drop altitude');
    if (r.deploymentAltitude && r.dropAltitude && (r.deploymentAltitude - r.dropAltitude) < 500) {
      recWarnings.push('Insufficient deployment margin');
    }
    if (recWarnings.length) {
      warnings.push({ id: r.id, warnings: recWarnings });
    }
  });
  return warnings;
};

export const recommendDeploymentAltitude = async (payload) => {
  // payload: { speed, aircraft, jumpType, systemType }
  // Simple linear model based on historical data (mocked).
  const base = 5000;
  const speedFactor = (payload.speed || 0) * 5;
  const aircraftFactor = payload.aircraft && payload.aircraft.includes('C-130') ? 200 : 0;
  const typeFactor = payload.jumpType === 'HALO' ? -800 : payload.jumpType === 'HAHO' ? -600 : 0;
  const systemFactor = payload.systemType === 'MCPS' ? 100 : 0;
  const recommended = Math.round(base + speedFactor + aircraftFactor + typeFactor + systemFactor);
  return recommended;
};

export const answerQuery = async (query, records) => {
  // Very naive keyword based answer generation.
  const lower = query.toLowerCase();
  if (lower.includes('highest') && lower.includes('altitude')) {
    const maxRec = records.reduce((prev, cur) => (cur.dropAltitude > (prev?.dropAltitude || 0) ? cur : prev), {});
    return `Highest altitude jump: ${maxRec.dropAltitude} ft by ${maxRec.jumperName} on ${maxRec.jumpDate}.`;
  }
  if (lower.includes('top') && lower.includes('jumper')) {
    // Count jumps per jumper.
    const counts = {};
    records.forEach((r) => {
      counts[r.jumperName] = (counts[r.jumperName] || 0) + 1;
    });
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    return `Top jumpers: ${sorted.map(([name, cnt]) => `${name} (${cnt})`).join(', ')}.`;
  }
  if (lower.includes('average') && lower.includes('speed') && lower.includes('aircraft')) {
    const speeds = {};
    const counts = {};
    records.forEach((r) => {
      if (r.aircraft) {
        speeds[r.aircraft] = (speeds[r.aircraft] || 0) + (r.speed || 0);
        counts[r.aircraft] = (counts[r.aircraft] || 0) + 1;
      }
    });
    const avg = Object.entries(speeds).map(([ac, total]) => {
      const avgSpeed = Math.round(total / counts[ac]);
      return `${ac}: ${avgSpeed} kts`;
    }).join(', ');
    return `Average speed by aircraft: ${avg}.`;
  }
  if (lower.includes('agency') && (lower.includes('stat') || lower.includes('statistics'))) {
    const agencyMap = {};
    records.forEach((r) => {
      const ag = r.agencyBelonging || 'Unknown';
      agencyMap[ag] = (agencyMap[ag] || 0) + 1;
    });
    const parts = Object.entries(agencyMap).map(([ag, cnt]) => `${ag}: ${cnt}`);
    return `Agency statistics – jump counts: ${parts.join(', ')}.`;
  }
  return "I couldn't understand the query. Try asking about highest altitude, top jumpers, average speed by aircraft, or agency statistics.";
};
