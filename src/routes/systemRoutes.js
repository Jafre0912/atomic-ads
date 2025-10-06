// src/routes/systemRoutes.js
const express = require('express');
const router = express.Router();
const systemController = require('../controllers/systemController');

// POST /api/system/trigger-reminders
router.post('/trigger-reminders', systemController.triggerReminders);

module.exports = router;