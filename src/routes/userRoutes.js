// src/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// GET /api/users/:userId/alerts
router.get('/:userId/alerts', userController.getUserAlerts);

// PATCH /api/users/:userId/alerts/:alertId/read
router.patch('/:userId/alerts/:alertId/read', userController.markAlertRead);

// POST /api/users/:userId/alerts/:alertId/snooze
router.post('/:userId/alerts/:alertId/snooze', userController.snoozeAlert);

module.exports = router;