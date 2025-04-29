import express from 'express';
import authController from '../controllers/authController.js';

const router = express.Router();

router.route('/auth/login').post(authController.login);

router.route('/auth/logout').post(authController.logout);

export default router;