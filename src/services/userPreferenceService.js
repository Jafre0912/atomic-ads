// src/services/userPreferenceService.js
const db = require('../models/db');

class UserPreferenceService {
  getPreference(userId, alertId) {
    return db.userAlertPreferences.find(p => p.userId === userId && p.alertId === alertId);
  }

  upsertPreference(userId, alertId, data) {
    const prefIndex = db.userAlertPreferences.findIndex(p => p.userId === userId && p.alertId === alertId);
    if (prefIndex > -1) {
      db.userAlertPreferences[prefIndex] = { ...db.userAlertPreferences[prefIndex], ...data };
      return db.userAlertPreferences[prefIndex];
    } else {
      const newPref = { userId, alertId, status: 'unread', snoozedUntil: null, ...data };
      db.userAlertPreferences.push(newPref);
      return newPref;
    }
  }

  markAsRead(userId, alertId) {
    return this.upsertPreference(userId, alertId, { status: 'read' });
  }

  markAsUnread(userId, alertId) {
    return this.upsertPreference(userId, alertId, { status: 'unread' });
  }

  snooze(userId, alertId) {
    const today = new Date();
    const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59);
    return this.upsertPreference(userId, alertId, { snoozedUntil: endOfDay });
  }
}

module.exports = new UserPreferenceService();