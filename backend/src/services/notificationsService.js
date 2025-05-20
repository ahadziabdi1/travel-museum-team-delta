import { Notification } from '../models/index.js';

const notificationService = {

    getNotifications: async (userId) => {
        return await Notification.findAll({
            where: { receiver_id: userId },
            order: [['createdAt', 'DESC']],
            include: [
                { association: 'sender', attributes: ['user_id', 'name', 'email'] },
                { association: 'receiver', attributes: ['user_id', 'name', 'email'] }
            ]
        });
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
    }
};

export default notificationService;
