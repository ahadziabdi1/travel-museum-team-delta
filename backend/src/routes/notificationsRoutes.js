import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { getNotifications, getNotificationsForUser, createNotification, markAsRead, replyToNotification } from '../controllers/notificationsController.js';

const router = express.Router();

router.get('/', authMiddleware.optionalAuth, getNotifications);
router.get('/:userId', getNotificationsForUser);
router.post('/', authMiddleware.optionalAuth, createNotification);
router.patch('/:notificationId/read', markAsRead);
router.patch('/:notificationId/reply', replyToNotification);

export default router;
