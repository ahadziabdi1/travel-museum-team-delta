import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';
import { getNotifications, createNotification, markAsRead, replyToNotification, deleteNotification } from '../controllers/notificationsController.js';


const router = express.Router();

router.get('/', authMiddleware.optionalAuth, getNotifications);
router.post('/', authMiddleware.optionalAuth, createNotification);
router.patch('/:notificationId/read', markAsRead);
router.patch('/:notificationId/reply', replyToNotification);
router.delete('/:notificationId', authMiddleware.optionalAuth, deleteNotification);


export default router;