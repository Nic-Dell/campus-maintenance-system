const express = require('express');
const profileController = require('../controllers/profileController');
const { isLoggedIn } = require('../middleware/auth');
const { parseProfileImage } = require('../middleware/imageUploads');
const { verifyToken } = require('../middleware/csrf');

const router = express.Router();

router.get('/profile', isLoggedIn, profileController.getProfile);
router.post('/profile', isLoggedIn, parseProfileImage, verifyToken, profileController.postProfile);
router.get('/profile/image', isLoggedIn, profileController.getProfileImage);

module.exports = router;
