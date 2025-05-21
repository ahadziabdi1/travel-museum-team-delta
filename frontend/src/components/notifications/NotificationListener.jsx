import { useRef, useEffect, useState } from "react";
import { Modal, Button, Row, Col } from "react-bootstrap";
import useSocketEvents from "@/context/SocketEvent";
import { showToast } from "@/utils/showToast";
import { useNotifications } from "@/components/dashboard/workspace/notifications/useNotifications";

export default function NotificationListener() {
  const [modalVisible, setModalVisible] = useState(false);
  const [notifData, setNotifData] = useState(null);
  const { handleMarkAsRead } = useNotifications();
  const interactedIds = useRef(new Set());

  // 🧠 Allow manual triggers to prevent showing toast for manually opened
  useEffect(() => {
    const handler = (e) => {
      interactedIds.current.add(e.detail);
    };
    window.addEventListener("notificationManuallyViewed", handler);
    return () => window.removeEventListener("notificationManuallyViewed", handler);
  }, []);

  const openModalFromToast = async (notif) => {
    setNotifData(notif);
    setModalVisible(true);
    if (!notif.read) await handleMarkAsRead(notif);
  };

  // ✅ ONLY handle notifications
  useSocketEvents(
    null,
    (notif) => {
      console.log("🧨 RECEIVED SOCKET NOTIFICATION:", notif); // ← 🔍 PUT THIS HERE
  
      if (!notif?.title || !notif?.message) return;
      if (interactedIds.current.has(notif.notification_id)) return;
  
      showToast(
        `New message from ${notif.name}`,
        notif.title,
        () => openModalFromToast(notif),
        notif.notification_id
      );
    },
    null
  );
  
  
  

  const handleReply = (notif) => {
    const mailto = `mailto:${notif.email}?subject=Re: ${notif.title}&body=${encodeURIComponent(
      notif.reply || ""
    )}`;
    window.open(mailto, "_blank");
    setModalVisible(false);
  };

  return (
    <Modal show={modalVisible} onHide={() => setModalVisible(false)} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>New Notification</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {notifData && (
          <>
            <Row className="mb-2">
              <Col sm={4}><strong>From:</strong></Col>
              <Col sm={8}>{notifData.name} ({notifData.email})</Col>
            </Row>
            <Row className="mb-2">
              <Col sm={4}><strong>Title:</strong></Col>
              <Col sm={8}>{notifData.title}</Col>
            </Row>
            <Row className="mb-2">
              <Col sm={4}><strong>Received:</strong></Col>
              <Col sm={8}>{new Date(notifData.createdAt).toLocaleString()}</Col>
            </Row>
            <Row>
              <Col sm={4}><strong>Message:</strong></Col>
              <Col sm={8}>
                <div className="message-box text-break overflow-auto">
                  {notifData.message}
                </div>
              </Col>
            </Row>
          </>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-secondary" onClick={() => setModalVisible(false)}>Close</Button>
        <Button variant="outline-brown" onClick={() => handleReply(notifData)}>Reply</Button>
      </Modal.Footer>
    </Modal>
  );
}
