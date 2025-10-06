// src/services/analyticsService.js
const db = require('../models/db');

class AnalyticsService {
  getSystemWideMetrics() {
    const totalAlertsCreated = db.alerts.length;
    let totalDelivered = 0; // This is tricky to track without a delivery log, so we'll simplify.
    let totalRead = 0;
    let totalSnoozed = 0;

    const breakdownBySeverity = {
      Info: 0,
      Warning: 0,
      Critical: 0,
    };

    const snoozedCountsPerAlert = {};

    db.alerts.forEach(alert => {
      breakdownBySeverity[alert.severity]++;
      snoozedCountsPerAlert[alert.id] = 0;
    });

    db.userAlertPreferences.forEach(pref => {
      if (pref.status === 'read') {
        totalRead++;
      }
      const isSnoozed = pref.snoozedUntil && new Date() < new Date(pref.snoozedUntil);
      if (isSnoozed) {
        totalSnoozed++;
        if (snoozedCountsPerAlert[pref.alertId] !== undefined) {
         snoozedCountsPerAlert[pref.alertId]++;
        }
      }
    });

    return {
      totalAlertsCreated,
      alertsRead: totalRead,
      alertsCurrentlySnoozed: totalSnoozed,
      breakdownBySeverity,
      snoozedCountsPerAlert,
    };
  }
}

module.exports = new AnalyticsService();