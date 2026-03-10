const express = require('express');
const announcementController = require('../controllers/announcementController');
const {
  authMiddleware,
  requireAuth,
  requireAdmin
} = require('../middleware/authMiddleware');

const router = express.Router();

// Admin: create announcement
router.post(
  '/admin/announcements',
  authMiddleware,
  requireAuth,
  requireAdmin,
  announcementController.createAnnouncement
);

// Citizen: get active announcements
router.get('/announcements', announcementController.getActiveAnnouncements);

module.exports = router;

