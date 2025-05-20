import useSocketEvents from '../../context/SocketEvent';
import { showToast } from '@/utils/showToast';

export default function NotificationListener() {
  const handleNotificationEvent = (data) => {

    let title = 'Notification';
    let message = '';

    if (data?.reply) {
      title = 'Notification Replied';
      message = `Notification #${data.notificationId} was replied to.`;
    } else if (data?.notificationId) {
      title = 'Notification Read';
      message = `Notification #${data.notificationId} was read.`;
    } else if (data?.notification_id && data?.message) {
      title = 'New Notification';
      message = `${data.name}: ${data.message}`;
    }

    showToast(title, message);
  };

  useSocketEvents(() => {}, handleNotificationEvent);

  return null;
}
