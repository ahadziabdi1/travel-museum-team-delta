import React from "react";
import { Card, Button, Badge } from "react-bootstrap";

export default function NotificationList({
  notifications = [],
  onReply,
  onDelete,
  onMarkAsRead,
  onOpenDetails,
}) {
  return (
    <>
      {notifications.map((notif, index) => {
        const fallbackKey = `${notif.email}-${notif.title}-${notif.message}-${index}`;
        return (
          <Card
            key={notif.notification_id || fallbackKey}
            className="mb-3 shadow-sm"
            onDoubleClick={() => onOpenDetails(notif)}
          >
            <Card.Body>
              <Card.Title className="d-flex justify-content-between align-items-center">
                {notif.title}
                {!notif.read && (
                  <Badge bg="info" pill className="ms-2">
                    Unread
                  </Badge>
                )}
              </Card.Title>
              <Card.Subtitle className="mb-2 text-muted">
                From: {notif.name} ({notif.email})
              </Card.Subtitle>
              <Card.Text className="text-truncate" style={{ maxWidth: "100%" }}>
                {notif.message}
              </Card.Text>
              <div className="d-flex justify-content-end gap-2">
                {!notif.read && (
                  <Button
                    variant="outline-success"
                    size="sm"
                    onClick={() => onMarkAsRead(notif)}
                  >
                    Mark as Read
                  </Button>
                )}
                <Button
                  variant="outline-brown"
                  size="sm"
                  onClick={() => onReply(notif)}
                >
                  Reply
                </Button>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => onDelete(notif)}
                >
                  Delete
                </Button>
              </div>
            </Card.Body>
          </Card>
        );
      })}
    </>
  );
}
