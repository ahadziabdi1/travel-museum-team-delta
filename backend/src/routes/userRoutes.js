// src/routes/userRouter.js

import express from 'express';
import * as userController from '../controllers/userController.js';
import upload from '../middleware/multer.js';
import authMid from '../middleware/authMiddleware.js';


const router = express.Router();
router.post(
    '/',
    upload.single('profilePic'),
   (req, res, next) => {
     console.log('>> HIT createUser PUBLIC ROUTE');
     return userController.createUser(req, res, next);
   }
  );

router.get('/verify/:token', userController.verifyEmail);
router.post('/verify-code', userController.verifyCode);

router.post('/send-reset-code', userController.sendPasswordResetCode);  
router.post('/verify-reset-code', userController.verifyPasswordResetCode);  

router.post('/reset-password', userController.resetPasswordWithCode);


// Protected: all routes below require a valid JWT 
router.use(authMid.hasToken);

// Self-service endpoints
router.get('/me',  userController.getCurrentUser);
router.patch('/me', upload.single('profilePic'), userController.updateCurrentUser);
router.delete('/me', userController.deleteCurrentUser);

// Change password (self-service)
router.patch('/change-password', authMid.hasToken, userController.changePassword);

// List all users (admin only)
router.get('/', authMid.ensureAdmin, userController.getAllUsers);
// Get a user by ID (admin or the user themself)
router.get('/:id', authMid.ensureSelfOrAdmin, userController.getUserById);
// Update a user by ID (admin or the user themself)
router.put('/:id', authMid.ensureSelfOrAdmin, upload.single('profilePic'), userController.updateUser);
// Block or unblock a user (admin only)
router.patch('/:id/block', authMid.ensureAdmin, userController.toggleBlockUser);
// Delete a user by ID (admin only)
router.delete('/:id', authMid.ensureAdmin, userController.deleteUser);

export default router;
