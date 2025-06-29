import express from 'express';
import { login,register, profile, logout, updateProfile } from '../controllers/user.controller.js';
import isAuthenticated from '../middelwares/isAuthenticated.js';
import upload from '../utils/multer.js';

// Creates a new router instance
const router = express.Router();

// Defines the registration route
router.route('/register')
  .post(register);

// Defines the login route
router.route('/login')
  .post(login);

// Defines the logout route
router.route('/logout')
  .get(logout);

// Defines the profile route, protected by the isAuthenticated middleware
router.route('/profile')
  .get(isAuthenticated, profile);

router.route('/profile/update')
   .put(isAuthenticated, upload.single("profilePhoto"), updateProfile);

export default router;