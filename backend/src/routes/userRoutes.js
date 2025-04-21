import express from 'express';
import { body, param } from 'express-validator';
import * as userController from '../controllers/userController.js';
import { Museum } from '../models/index.js';
import authMid from '../middleware/authMiddleware.js';

const router = express.Router();

router.get(
  '/',
  userController.getAllUsers
);

router.get(
  '/:id',
  authMid.hasToken,
  param('id').isInt().withMessage('ID must be an integer'),
  userController.getUserById
);

router.post(
  '/',
  body('name')
    .notEmpty().withMessage('Name is required'),
    body('email')
    .notEmpty().withMessage('Email is required')
    .bail()
    .isEmail().withMessage('Email must be a valid email address'),
  body('password')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/)
    .withMessage('Password must contain both letters and numbers'),
  body('role')
    .notEmpty().withMessage('Role is required')
    .isIn(['admin', 'curator', 'visitor'])
    .withMessage('Role must be admin, curator or visitor'),
  body('museum_id')
    .optional()
    .isInt().withMessage('museum_id must be an integer')
    .bail()
    .custom(async value => {
      const m = await Museum.findByPk(value);
      if (!m) return Promise.reject('museum_id does not exist');
    }),
  body('is_verified')
    .optional()
    .isBoolean().withMessage('is_verified must be true or false'),
  body('is_blocked')
    .optional()
    .isBoolean().withMessage('is_blocked must be true or false'),
  userController.createUser
);

router.put(
  '/:id',
  authMid.hasToken, authMid.isAdmin,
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
  body('museum_id')
    .optional()
    .isInt().withMessage('museum_id must be an integer')
    .bail()
    .custom(async value => {
      const m = await Museum.findByPk(value);
      if (!m) return Promise.reject('museum_id does not exist');
    }),
  body('is_verified')
    .optional()
    .isBoolean().withMessage('is_verified must be true or false'),
  body('is_blocked')
    .optional()
    .isBoolean().withMessage('is_blocked must be true or false'),
  userController.updateUser
);

router.delete(
  '/:id',
  authMid.hasToken, authMid.isAdmin,
  param('id').isInt().withMessage('ID must be an integer'),
  userController.deleteUser
);

export default router;
