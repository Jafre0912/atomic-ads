// src/routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
router.get('/analytics', adminController.getAnalytics);

// POST /api/admin/alerts
router.post('/alerts', adminController.createAlert);

// GET /api/admin/alerts
router.get('/alerts', adminController.getAlerts);

// PUT /api/admin/alerts/:id
router.put('/alerts/:id', adminController.updateAlert);

module.exports = router;