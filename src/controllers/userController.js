// src/controllers/userController.js
const AlertService = require('../services/alertService');
const UserPreferenceService = require('../services/userPreferenceService');

exports.getUserAlerts = (req, res) => {
  const userId = parseInt(req.params.userId, 10);
  const allAlerts = AlertService.getAllAlerts({ status: 'active' });

  // Filter alerts based on user visibility
  const userAlerts = allAlerts.filter(alert => {
    const targetUsers = AlertService.getTargetUsersForAlert(alert);
    return targetUsers.some(user => user.id === userId);
  }).map(alert => {
      const preference = UserPreferenceService.getPreference(userId, alert.id);
      return { ...alert, userStatus: preference || { status: 'unread', snoozedUntil: null } };
  });

  res.status(200).json(userAlerts);
};

exports.markAlertRead = (req, res) => {
    const { userId, alertId } = req.params;
    const preference = UserPreferenceService.markAsRead(parseInt(userId), parseInt(alertId));
    res.status(200).json(preference);
};

exports.snoozeAlert = (req, res) => {
    const { userId, alertId } = req.params;
    const preference = UserPreferenceService.snooze(parseInt(userId), parseInt(alertId));
    res.status(200).json(preference);
};