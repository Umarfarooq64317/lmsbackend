const express = require('express');
const router = express.Router();
const { verifyToken } = require('../controllers/authController');
const { getProfile, updateProfile, completeLesson, getStats } = require('../controllers/userController');

router.use(verifyToken);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.post('/complete-lesson', completeLesson);
router.get('/stats', getStats);

module.exports = router;

