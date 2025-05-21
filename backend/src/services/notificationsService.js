import { Notification, User } from '../models/index.js';
import { Op } from 'sequelize';
import logger from '../services/loggerService.js';

const notificationService = {

  getNotificationsPaginated: async ({ page = 1, limit = 10, search = "" }) => {
    const offset = (page - 1) * limit;

    logger.silly(`Fetching notifications: page=${page}, limit=${limit}, search="${search}"`);

    const where = search
      ? {
        [Op.or]: [
          { title: { [Op.iLike]: `%${search}%` } },
          { message: { [Op.iLike]: `%${search}%` } },
        ]
      }
      : {};

    const { rows, count } = await Notification.findAndCountAll({
      where,
      include: [
        {
          model: User,
          as: "sender",
          attributes: ["user_id", "name", "email"],
        },
      ],
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    });

    logger.info(`Fetched ${rows.length} notifications (total: ${count})`);

    return {
      notifications: rows.map((n) => ({
        notification_id: n.id,
        title: n.title,
        message: n.message,
        read: n.read,
        replied: n.replied,
        reply: n.reply,
        createdAt: n.createdAt,
        email: n.sender?.email,
        name: n.sender?.name,
      })),
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(count / limit),
        totalItems: count,
      }
    };
  },

  createNotification: async ({ sender_id, receiver_id, name, email, title, message }) => {
    logger.debug(`Creating notification from sender ID=${sender_id} to receiver ID=${receiver_id}`);

    if (!name || !email || !message) {
      logger.warn(`Missing required fields when creating notification: name=${name}, email=${email}, message=${message}`);
      throw new Error('Missing required fields');
    }

    const newNotification = await Notification.create({
      sender_id,
      receiver_id,
      name,
      email,
      title,
      message,
      read: false,
      replied: false,
    });

    logger.info(`Notification created with ID=${newNotification.id}`);
    return newNotification;
  },

  markNotificationAsRead: async (notificationId) => {
    logger.debug(`Marking notification ID=${notificationId} as read`);

    const notification = await Notification.findByPk(notificationId);
    if (!notification) {
      logger.warn(`Notification ID=${notificationId} not found for marking as read`);
      throw new Error('Notification not found');
    }

    notification.read = true;
    const updated = await notification.save();
    logger.info(`Notification ID=${notificationId} marked as read`);
    return updated;
  },

  replyToNotification: async (notificationId, replyText) => {
    logger.debug(`Replying to notification ID=${notificationId}`);

    if (!replyText) {
      logger.warn(`Missing reply text for notification ID=${notificationId}`);
      throw new Error('Reply text is required');
    }

    const notification = await Notification.findByPk(notificationId);
    if (!notification) {
      logger.warn(`Notification ID=${notificationId} not found for reply`);
      throw new Error('Notification not found');
    }

    notification.reply = replyText;
    notification.replied = true;
    const updated = await notification.save();
    logger.info(`Notification ID=${notificationId} replied to successfully`);
    return updated;
  },

  deleteNotification: async (notificationId) => {
    logger.debug(`Attempting to delete notification ID=${notificationId}`);

    const notification = await Notification.findByPk(notificationId);
    if (!notification) {
      logger.warn(`Notification ID=${notificationId} not found for deletion`);
      throw new Error('Notification not found');
    }

    await notification.destroy();
    logger.info(`Notification ID=${notificationId} deleted`);
  }
};

export default notificationService;
