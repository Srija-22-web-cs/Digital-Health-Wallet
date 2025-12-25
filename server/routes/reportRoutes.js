const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const verifyToken = require('../middleware/authMiddleware');

// 1. Upload Report
router.post('/', verifyToken, reportController.uploadMiddleware, reportController.uploadReport);

// 2. Get My Reports
router.get('/', verifyToken, reportController.getMyReports);

// 3. Download Report
router.get('/:id/download', verifyToken, reportController.downloadReport);

// 👇 4. THIS IS WHAT WAS LIKELY MISSING (Sharing Routes)
router.post('/share', verifyToken, reportController.shareReport);
router.get('/shared-with-me', verifyToken, reportController.getSharedReports);

module.exports = router;