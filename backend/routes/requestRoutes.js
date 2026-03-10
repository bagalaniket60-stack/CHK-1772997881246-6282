const express = require('express');
const multer = require('multer');
const path = require('path');
const requestController = require('../controllers/requestController');
const { authMiddleware, requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

// Multer storage for request images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const base = path.basename(file.originalname, ext).replace(/\s+/g, '-');
    cb(null, `${base}-${Date.now()}${ext}`);
  }
});

const upload = multer({ storage });

// Citizen creates a new request
router.post(
  '/',
  authMiddleware,
  requireAuth,
  upload.single('image'),
  requestController.createRequest
);

// Citizen "My Requests"
router.get(
  '/user/:userId',
  authMiddleware,
  requireAuth,
  requestController.getUserRequests
);

module.exports = router;

