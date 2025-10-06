// src/controllers/systemController.js
const AlertService = require('../services/alertService');
const UserPreferenceService = require('../services/userPreferenceService');
const NotificationService = require('../services/notificationService');

exports.triggerReminders = (req, res) => {
  console.log('--- ⏰ Triggering Reminder Check ---');
  const now = new Date();
  const activeAlerts = AlertService.getAllAlerts({ status: 'active' });

  let notificationsSent = 0;

  activeAlerts.forEach(alert => {
    // Check if alert is within its start/expiry window
    const startTime = new Date(alert.startTime);
    const expiryTime = new Date(alert.expiryTime);
    if (now < startTime || now > expiryTime) {
      return; // Skip if not in active window
    }

    const targetUsers = AlertService.getTargetUsersForAlert(alert);

    targetUsers.forEach(user => {
      const preference = UserPreferenceService.getPreference(user.id, alert.id) || { status: 'unread', snoozedUntil: null };

      const isSnoozed = preference.snoozedUntil && now < new Date(preference.snoozedUntil);
      const isRead = preference.status === 'read';

      if (!isRead && !isSnoozed) {
        NotificationService.sendNotification(user, alert, alert.deliveryType);
        notificationsSent++;
      }
    });
  });

  res.status(200).json({ message: 'Reminder check completed.', notificationsSent });
};