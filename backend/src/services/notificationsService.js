import { Notification, User } from '../models/index.js';

const notificationService = {

     getNotificationsPaginated: async ({ page = 1, limit = 10, search = "" }) => {
        const offset = (page - 1) * limit;
      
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

    getNotificationsForUser: async (userId) => {
        return await Notification.findAll({
            where: { receiver_id: userId },
            order: [['createdAt', 'DESC']],
            include: [
                { association: 'sender', attributes: ['user_id', 'name', 'email'] },
                { association: 'receiver', attributes: ['user_id', 'name', 'email'] }
            ]
        });
    },

    createNotification: async ({ sender_id, receiver_id, name, email, title, message }) => {
        if (!name || !email || !message) {
            throw new Error('Missing required fields');
        }

        return await Notification.create({
            sender_id,
            receiver_id,
            name,
            email,
            title,
            message,
            read: false,
            replied: false,
        });
    },

    markNotificationAsRead: async (notificationId) => {
        const notification = await Notification.findByPk(notificationId);
        if (!notification) {
            throw new Error('Notification not found');
        }
        notification.read = true;
        return await notification.save();
    },

    replyToNotification: async (notificationId, replyText) => {
        if (!replyText) {
            throw new Error('Reply text is required');
        }

        const notification = await Notification.findByPk(notificationId);
        if (!notification) {
            throw new Error('Notification not found');
        }

        notification.reply = replyText;
        notification.replied = true;
        return await notification.save();

    },

    deleteNotification: async (notificationId) => {
        const notification = await Notification.findByPk(notificationId);
        if (!notification) {
            throw new Error('Notification not found');
        }
        await notification.destroy();
    }
};

export default notificationService;
