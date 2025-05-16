import { Notification } from '../models/index.js';

const notificationService = {
    getNotificationsForUser: async (userId) => {
        return await Notification.findAll({
            where: { receiver_id: userId },
            order: [['createdAt', 'DESC']],
            include: [
                { association: 'sender', attributes: ['id', 'name', 'email'] },
                { association: 'receiver', attributes: ['id', 'name', 'email'] }
            ]
        });
    },

    createNotification: async ({ sender_id, receiver_id, title, message }) => {
        if (!title || !message) {
            throw new Error('Missing required fields');
          }
          
        return await Notification.create({
            sender_id,
            receiver_id,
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
    }
};

export default notificationService;
