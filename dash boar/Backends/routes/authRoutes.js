const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Login route
router.post('/login', authController.login);

// Register route (if any)
router.post('/register', authController.register);

// Profile route - GET request to /api/auth/profile
router.get('/profile', authController.profile);

// Logout route
router.post('/logout', authController.logout);

module.exports = router;
