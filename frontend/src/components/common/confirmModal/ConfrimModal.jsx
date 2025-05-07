// src/components/common/ConfirmModal/ConfirmModal.jsx
import React from "react";
import { Modal, Button, Image } from "react-bootstrap";

export default function ConfirmModal({
  show,
  title = "Please confirm",
  children,        // your question text
  imageSrc,        // optional – omit for the little modal
  onConfirm,
  onCancel,
  confirmText = "Delete",
  cancelText  = "Cancel",
  confirmVariant = "danger",
}) {
  return (
    <Modal
      show={show}
      onHide={onCancel}
      centered
      // ← NO size prop here, so it uses the default medium width
    >
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {imageSrc && (
          <Image src={imageSrc} fluid className="mb-3" />
        )}
        {children}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onCancel}>
          {cancelText}
        </Button>
        <Button variant={confirmVariant} onClick={onConfirm}>
          {confirmText}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
