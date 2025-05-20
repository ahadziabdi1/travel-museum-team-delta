import React, { useEffect, useState } from "react";
import { useNotifications } from "./useNotifications";
import NotificationList from "./notificationList/NotificationList";
import Pagination from "@common/PaginationComponent/PaginationComponent";
import TitleText from "@common/sectionTitle/SectionTitle";

export default function NotificationSection() {
  const pageSize = 10;

  const [page, setPage] = useState(1);
  const [filters] = useState({});
  const [search] = useState("");

  const {
    notifications,
    total,
    loading,
    error,
    fetchNotifications,
    handleMarkAsRead,
    deleteNotification,
  } = useNotifications();

  useEffect(() => {
    fetchNotifications(page, pageSize, filters, search);
  }, [page, pageSize, filters, search, fetchNotifications]);
  

  const handleReply = (notif) => {
    const mailto = `mailto:${notif.email}?subject=Re: ${notif.title}&body=${encodeURIComponent(
      notif.reply || ""
    )}`;
    window.open(mailto, "_blank");
  };

  const handleDelete = async (notif) => {
    await deleteNotification(notif.notification_id);
    fetchNotifications(page, pageSize, filters, search);
  };

  return (
    <>
      <TitleText className="mb-4">Notifications</TitleText>

      {loading && <div className="text-center my-4">Loading...</div>}
      {error && <div className="text-danger my-4">{error}</div>}

      <NotificationList
        notifications={notifications}
        onReply={handleReply}
        onDelete={handleDelete}
        onMarkAsRead={handleMarkAsRead}
      />

      {total > pageSize && (
        <div className="d-flex justify-content-center mt-4">
          <Pagination
            currentPage={page}
            totalPages={Math.ceil(total / pageSize)}
            setCurrentPage={setPage}
          />
        </div>
      )}
    </>
  );
}
