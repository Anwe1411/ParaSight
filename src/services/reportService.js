import { jumpRecordService } from './jumpRecordService';

export const reportService = {
  getSystemMetrics: async (systemType) => {
    try {
      const records = await jumpRecordService.getAll(systemType);

      if (!records || records.length === 0) {
        return {
          totalJumpers: 0,
          totalJumps: 0,
          avgDropAltitude: 0,
          avgDeploymentAltitude: 0,
          jumpTypeDistribution: [],
          agencyDistribution: [],
          aircraftUsage: [],
          monthlyTrend: [],
          highestAltitudeJumps: []
        };
      }

      // 1. Summary Metrics
      const uniqueJumpers = new Set(records.map(r => r.jumperName.trim()));
      const totalJumpers = uniqueJumpers.size;
      const totalJumps = records.length; // Number of drop entries

      const totalDropAlt = records.reduce((sum, r) => sum + (r.dropAltitude || 0), 0);
      const avgDropAltitude = Math.round(totalDropAlt / totalJumps);

      const totalDeployAlt = records.reduce((sum, r) => sum + (r.deploymentAltitude || 0), 0);
      const avgDeploymentAltitude = Math.round(totalDeployAlt / totalJumps);

      // 2. Distributions
      const jumpTypeCounts = {};
      const agencyCounts = {};
      const aircraftCounts = {};
      const monthlyCounts = {};

      records.forEach(r => {
        // Jump Type
        const jt = r.jumpType || 'Unknown';
        jumpTypeCounts[jt] = (jumpTypeCounts[jt] || 0) + 1;

        // Agency
        const ag = r.agencyBelonging || 'Unknown';
        agencyCounts[ag] = (agencyCounts[ag] || 0) + 1;

        // Aircraft
        const ac = r.aircraft || 'Unknown';
        aircraftCounts[ac] = (aircraftCounts[ac] || 0) + 1;

        // Monthly Trend (Date is YYYY-MM-DD)
        if (r.jumpDate && r.jumpDate.length >= 7) {
          const monthKey = r.jumpDate.substring(0, 7); // e.g., "2025-01"
          monthlyCounts[monthKey] = (monthlyCounts[monthKey] || 0) + 1;
        }
      });

      const jumpTypeDistribution = Object.keys(jumpTypeCounts).map(name => ({
        name,
        value: jumpTypeCounts[name]
      }));

      const agencyDistribution = Object.keys(agencyCounts).map(name => ({
        name,
        value: agencyCounts[name]
      }));

      const aircraftUsage = Object.keys(aircraftCounts).map(name => ({
        name,
        value: aircraftCounts[name]
      }));

      // Monthly Trend (Sorted Chronologically)
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const monthlyTrend = Object.keys(monthlyCounts)
        .sort()
        .map(key => {
          const [year, monthNum] = key.split('-');
          const monthIndex = parseInt(monthNum, 10) - 1;
          const label = `${months[monthIndex]} ${year.substring(2)}`;
          return {
            monthKey: key,
            month: label,
            count: monthlyCounts[key]
          };
        });

      // 3. Highest Altitude Jumps
      const highestAltitudeJumps = [...records]
        .sort((a, b) => (b.dropAltitude || 0) - (a.dropAltitude || 0))
        .slice(0, 10);

      return {
        totalJumpers,
        totalJumps,
        avgDropAltitude,
        avgDeploymentAltitude,
        jumpTypeDistribution,
        agencyDistribution,
        aircraftUsage,
        monthlyTrend,
        highestAltitudeJumps
      };
    } catch (error) {
      console.error('Error generating report metrics:', error);
      return {
        totalJumpers: 0,
        totalJumps: 0,
        avgDropAltitude: 0,
        avgDeploymentAltitude: 0,
        jumpTypeDistribution: [],
        agencyDistribution: [],
        aircraftUsage: [],
        monthlyTrend: [],
        highestAltitudeJumps: []
      };
    }
  }
};
