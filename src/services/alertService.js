// src/services/alertService.js
const db = require('../models/db');

class AlertService {
  createAlert(alertData) {
    const newAlert = {
      id: db.alerts.length + 1,
      ...alertData,
      createdAt: new Date(),
      status: 'active', // active, expired, archived
    };
    db.alerts.push(newAlert);
    return newAlert;
  }

  getAlertById(alertId) {
    return db.alerts.find(a => a.id === alertId);
  }

  getAllAlerts(filters = {}) {
    let filteredAlerts = [...db.alerts];
    // Apply filters if provided (e.g., status, severity)
    if (filters.status) {
        filteredAlerts = filteredAlerts.filter(a => a.status === filters.status);
    }
    if (filters.severity) {
        filteredAlerts = filteredAlerts.filter(a => a.severity === filters.severity);
    }
    return filteredAlerts;
  }

  updateAlert(alertId, updateData) {
    const alertIndex = db.alerts.findIndex(a => a.id === alertId);
    if (alertIndex === -1) return null;
    db.alerts[alertIndex] = { ...db.alerts[alertIndex], ...updateData };
    return db.alerts[alertIndex];
  }

  getTargetUsersForAlert(alert) {
    const { visibility } = alert;
    if (visibility.type === 'Organization') {
      return [...db.users];
    }
    if (visibility.type === 'Team') {
      return db.users.filter(u => visibility.targets.includes(u.teamId));
    }
    if (visibility.type === 'User') {
      return db.users.filter(u => visibility.targets.includes(u.id));
    }
    return [];
  }
}

module.exports = new AlertService();