import notificationService from '../services/notificationsService.js';
const ADMIN_ID = 1;

export const getNotifications = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;
    const result = await notificationService.getNotificationsPaginated({
      page: parseInt(page),
      limit: parseInt(limit),
      search,
    });

    res.json(result);
  } catch (err) {
    console.error("Failed to fetch notifications:", err);
    res.status(500).json({ message: "Failed to fetch notifications" });
  }
};

export const getNotificationsForUser = async (req, res) => {
  try {
    const notifications = await notificationService.getNotificationsForUser(req.params.userId);
    res.json(notifications);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message || 'Failed to fetch notifications' });
  }
};

export const createNotification = async (req, res) => {
  try {
    const { name, email, title, message } = req.body;

    const receiver_id = ADMIN_ID; 
    const sender_id = req.user?.id || null;
    const notificationTitle = title || `Contact Form Message from ${name}`;

    const notification = await notificationService.createNotification({
      sender_id,
      receiver_id,
      name,
      email,
      title: notificationTitle,
      message,
    });

    const enrichedNotification = {
      ...notification.toJSON(),
      notification_id: notification.id,
    };
    
    req.io.to("admin-room").emit("notificationCreated", enrichedNotification);

    res.status(201).json(notification);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create notification" });
  }
};

export const markAsRead = async (req, res) => {
  try {
    const notificationId = req.params.notificationId;

    await notificationService.markNotificationAsRead(notificationId);

    req.io.emit('notificationRead', {
      notification_id: notificationId,
    });

    res.json({ message: 'Notification marked as read' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update notification' });
  }
};

export const replyToNotification = async (req, res) => {
  try {
    const notificationId = req.params.notificationId;
    const { reply } = req.body;

    await notificationService.replyToNotification(notificationId, reply);

    req.io.emit('notificationReplied', { notificationId, reply });

    res.json({ message: 'Reply saved successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to reply to notification' });
  }
};


export const deleteNotification = async (req, res) => {
  try {
    const notificationId = req.params.notificationId;
    await notificationService.deleteNotification(notificationId);
    res.json({ message: 'Notification deleted successfully' });
  } catch (err) {
    console.error(err);
    if (err.message === 'Notification not found') {
      res.status(404).json({ message: err.message });
    } else {
      res.status(500).json({ message: err.message || 'Failed to delete notification' });
    }
  }
};

