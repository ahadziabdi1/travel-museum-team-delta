import API from "./AxiosInstance";

export const getNotifications = async (params) => {
  const res = await API.get('/notifications', { params }); 
  return res.data;
};

export const getNotificationsForUser = async (userId) => {
  const res = await API.get(`/notifications/${userId}`);
  return res.data;
};

export const createNotification = async (data) => {
  const res = await API.post('/notifications', data);
  return res.data;
};

export const markAsRead = async (notificationId) => {
  const res = await API.patch(`/notifications/${notificationId}/read`);
  return res.data;
};

export const replyToNotification = async (notificationId, replyText) => {
  const res = await API.patch(`/notifications/${notificationId}/reply`, {
    reply: replyText,
  });
  return res.data;
};

export const deleteNotification = async (notificationId) => {
  const res = await API.delete(`/notifications/${notificationId}`);
  return res.data;
};
