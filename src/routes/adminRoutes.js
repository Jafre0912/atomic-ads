const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
router.get('/analytics', adminController.getAnalytics);

router.post('/alerts', adminController.createAlert);
router.get('/alerts', adminController.getAlerts);
router.put('/alerts/:id', adminController.updateAlert);
module.exports = router;