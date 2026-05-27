const express = require('express');
const router = express.Router();

const {registerUser, loginUser, profile, adminDashboard} = require('../controller/authController');
const {protected, authorize} = require('../middleware/authMiddleWare');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protected, profile);
router.get('/admin', protected, authorize('admin'), adminDashboard);

module.exports = router;
