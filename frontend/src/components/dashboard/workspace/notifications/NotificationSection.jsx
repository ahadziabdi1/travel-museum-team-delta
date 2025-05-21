import React, { useEffect, useState } from "react";
import { useNotifications } from "./useNotifications";
import NotificationList from "./notificationList/NotificationList";
import NotificationDetailsModal from "./notificationList/notificationModal/NotificationDetailsModal";
import ConfirmModal from "@/components/common/confirmModal/ConfirmModal";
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
    handleDeleteNotification,
  } = useNotifications();

  useEffect(() => {
    fetchNotifications(page, pageSize, filters, search);
  }, [page, pageSize, filters, search, fetchNotifications]);

  const [showDel, setShowDel] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const onDeleteClick = (notif) => {
    setToDelete(notif);
    setShowDel(true);
  };
  const confirmDelete = async () => {
    await handleDeleteNotification(toDelete.notification_id, page, pageSize, filters, search);
    setShowDel(false);
    setToDelete(null);
  };

  


  const [detailsModalVisible, setDetailsModalVisible] = useState(false);
  const [selectedNotif, setSelectedNotif] = useState(null);
  const onOpenDetails = async (notif) => {
    setSelectedNotif(notif);
    setDetailsModalVisible(true);
    if (!notif.read) {
      await handleMarkAsRead(notif);
    }
  };

  const handleReplyAndClose = (notif) => {
    const mailto = `mailto:${notif.email}?subject=Re: ${notif.title}&body=${encodeURIComponent(
      notif.reply || ""
    )}`;
    window.open(mailto, "_blank");
    setDetailsModalVisible(false); 
  };
  

  return (
    <>
      <TitleText className="mb-4">Notifications</TitleText>

      {loading && <div className="text-center my-4">Loading...</div>}
      {error && <div className="text-danger my-4">{error}</div>}

      <NotificationList
        notifications={notifications}
        onReply={handleReplyAndClose}
        onDelete={onDeleteClick}
        onMarkAsRead={handleMarkAsRead}
        onOpenDetails={onOpenDetails}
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

      <ConfirmModal
        show={showDel}
        title="Delete Notification?"
        onCancel={() => setShowDel(false)}
        onConfirm={confirmDelete}
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="danger"
      >
        Are you sure you want to delete the message from{" "}
        <strong>{toDelete?.name}</strong>?
      </ConfirmModal>

      <NotificationDetailsModal
        show={detailsModalVisible}
        onHide={() => setDetailsModalVisible(false)}
        notification={selectedNotif}
        onReply={handleReplyAndClose}
      />
    </>
  );
}
