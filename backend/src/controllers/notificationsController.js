import notificationService from '../services/notificationsService.js';

const ADMIN_ID = 1;

export const getNotifications = async (req, res) => {
  const userId = req.user?.id;

  try {
    const notifications = await notificationService.getNotifications(userId);
    res.json(notifications);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message || 'Failed to fetch notifications' });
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
    console.log('req.user:', req.user); 

    const receiver_id = ADMIN_ID;
    const sender_id = req.user?.id || null;
    console.log('Using sender_id:', sender_id); 
    const notificationTitle = title || `Contact Form Message from ${name}`;

    if (!name || !email || !message) {
      throw new Error('Missing required fields');
    }

    const notification = await notificationService.createNotification({
      sender_id,
      receiver_id,
      name,
      email,
      title,
      message,
    });

    res.status(201).json(notification);
  } catch (err) {
    console.error(err);
    if (err.message === 'Missing required fields') {
      res.status(400).json({ message: err.message });
    } else {
      res.status(500).json({ message: err.message || 'Failed to create notification' });
    }
  }
};

export const markAsRead = async (req, res) => {
  try {
    const notificationId = req.params.notificationId;
    await notificationService.markNotificationAsRead(notificationId);
    res.json({ message: 'Notification marked as read' });
  } catch (err) {
    console.error(err);
    if (err.message === 'Notification not found') {
      res.status(404).json({ message: err.message });
    } else {
      res.status(500).json({ message: err.message || 'Failed to update notification' });
    }
  }
};

export const replyToNotification = async (req, res) => {
  try {
    const notificationId = req.params.notificationId;
    const { reply } = req.body;
    await notificationService.replyToNotification(notificationId, reply);
    res.json({ message: 'Reply saved successfully' });
  } catch (err) {
    console.error(err);
    if (err.message === 'Notification not found' || err.message === 'Reply text is required') {
      res.status(400).json({ message: err.message });
    } else {
      res.status(500).json({ message: err.message || 'Failed to update notification' });
    }
  }
};
