import express from 'express';
import { body, param } from 'express-validator';
import * as userController from '../controllers/userController.js';
import { Museum } from '../models/index.js';
import upload from '../middleware/multer.js';
import authMid from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', userController.getAllUsers);

router.get(
  '/:id',
  authMid.hasToken,
  param('id').isInt().withMessage('ID must be an integer'),
  userController.getUserById
);

router.post(
  '/',
  upload.single('profilePic'), 
  [
    body('name')
      .trim()
      .notEmpty().withMessage('Name is required'),
    body('email')
      .trim()
      .notEmpty().withMessage('Email is required')
      .bail()
      .isEmail().withMessage('Email must be valid'),
    body('password')
      .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
      .matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/)
      .withMessage('Password must contain letters and numbers'),
    body('role')
      .notEmpty().withMessage('Role is required')
      .isIn(['admin', 'curator', 'visitor'])
      .withMessage('Role must be admin, curator or visitor'),
    body('is_verified')
      .optional()
      .toBoolean()
      .isBoolean().withMessage('is_verified must be true or false'),
    body('is_blocked')
      .optional()
      .toBoolean()
      .isBoolean().withMessage('is_blocked must be true or false'),
    body('failed_attempts')
      .optional()
      .toInt()
      .isInt().withMessage('failed_attempts must be an integer')
  ],
  userController.createUser
);


// UPDATE user
router.put(
  '/:id',
  authMid.hasToken, authMid.isAdmin,
  upload.single('profilePic'),
  [
    param('id').isInt().withMessage('ID must be an integer'),
    body('name')
      .optional()
      .notEmpty().withMessage('Name cannot be empty'),
    body('email')
      .optional()
      .isEmail().withMessage('Valid email is required'),
    body('password')
      .optional()
      .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
      .matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/)
      .withMessage('Password must contain both letters and numbers'),
    body('role')
      .optional()
      .isIn(['admin', 'curator', 'visitor'])
      .withMessage('Role must be admin, curator or visitor'),
    body('is_verified')
      .optional()
      .isBoolean().withMessage('is_verified must be true or false'),
    body('is_blocked')
      .optional()
      .isBoolean().withMessage('is_blocked must be true or false')
  ],
  userController.updateUser
);

// DELETE user
router.delete(
  '/:id',
  authMid.hasToken, authMid.isAdmin,
  param('id').isInt().withMessage('ID must be an integer'),
  userController.deleteUser
);

// BLOCK / UNBLOCK
router.patch(
  '/:id/block',
  param('id').isInt().withMessage('ID must be an integer'),
  userController.toggleBlockUser
);

export default router;
