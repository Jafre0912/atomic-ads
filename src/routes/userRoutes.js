const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/:userId/alerts', userController.getUserAlerts);
router.patch('/:userId/alerts/:alertId/read', userController.markAlertRead);
router.post('/:userId/alerts/:alertId/snooze', userController.snoozeAlert);
module.exports = router;