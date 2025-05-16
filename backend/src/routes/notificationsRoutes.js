import express from 'express';

import {
  getNotificationsForUser,
  createNotification,
  markAsRead,
  replyToNotification,
} from '../controllers/notificationsController.js';

const router = express.Router();

router.get('/:userId', getNotificationsForUser);
router.post('/', createNotification);
router.patch('/:notificationId/read', markAsRead);
router.patch('/:notificationId/reply', replyToNotification);

export default router;
