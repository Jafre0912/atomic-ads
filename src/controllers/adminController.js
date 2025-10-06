// src/controllers/adminController.js
const AlertService = require('../services/alertService');

exports.createAlert = (req, res) => {
  // In a real app, add validation for the request body
  const alertData = req.body;
  const newAlert = AlertService.createAlert(alertData);
  res.status(201).json(newAlert);
};
// src/controllers/adminController.js (add this function)
const AnalyticsService = require('../services/analyticsService');

exports.getAnalytics = (req, res) => {
    const metrics = AnalyticsService.getSystemWideMetrics();
    res.status(200).json(metrics);
};


exports.getAlerts = (req, res) => {
  const alerts = AlertService.getAllAlerts(req.query);
  res.status(200).json(alerts);
};

exports.updateAlert = (req, res) => {
    const alertId = parseInt(req.params.id, 10);
    const updatedAlert = AlertService.updateAlert(alertId, req.body);
    if (!updatedAlert) {
        return res.status(404).json({ message: 'Alert not found' });
    }
    res.status(200).json(updatedAlert);
};