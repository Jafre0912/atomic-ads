const express = require('express');
const router = express.Router();
const systemController = require('../controllers/systemController');
router.post('/trigger-reminders', systemController.triggerReminders);

module.exports = router;