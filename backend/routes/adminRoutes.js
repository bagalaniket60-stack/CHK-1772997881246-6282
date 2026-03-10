const express = require('express');
const adminController = require('../controllers/adminController');
const {
  authMiddleware,
  requireAuth,
  requireAdmin
} = require('../middleware/authMiddleware');

const router = express.Router();

// Admin: get all requests (optionally filtered by service)
router.get(
  '/requests',
  authMiddleware,
  requireAuth,
  requireAdmin,
  adminController.getAllRequests
);

// Admin: update request status / assigned worker
router.put(
  '/requests/:id',
  authMiddleware,
  requireAuth,
  requireAdmin,
  adminController.updateRequest
);

module.exports = router;

