import React from "react";
import { Modal, Button, Row, Col } from "react-bootstrap";

export default function NotificationDetailsModal({ show, onHide, notification, onReply }) {
  if (!notification) return null;

  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Notification Details</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Row className="mb-2">
          <Col sm={4}><strong>From:</strong></Col>
          <Col sm={8}>{notification.name} ({notification.email})</Col>
        </Row>
        <Row className="mb-2">
          <Col sm={4}><strong>Title:</strong></Col>
          <Col sm={8}>{notification.title}</Col>
        </Row>
        <Row className="mb-2">
          <Col sm={4}><strong>Received:</strong></Col>
          <Col sm={8}>{new Date(notification.createdAt).toLocaleString()}</Col>
        </Row>
        <Row>
          <Col sm={4}><strong>Message:</strong></Col>
          <Col sm={8}>
            <div className="message-box text-break overflow-auto">
              {notification.message}
            </div>
          </Col>
        </Row>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-secondary" onClick={onHide}>
          Close
        </Button>
        <Button variant="outline-brown" onClick={() => onReply(notification)}>
          Reply
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
