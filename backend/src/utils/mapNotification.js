export const mapNotification = (n) => ({
    notification_id: n.id,     
    title: n.title,
    message: n.message,
    read: n.read,
    replied: n.replied,
    reply: n.reply,
    createdAt: n.createdAt,
    email: n.email,
    name: n.name,
  });
  