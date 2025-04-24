// src/components/ImageUploader/ImageUploader.jsx
import React, { useRef, useEffect, useState } from "react";
import { Form, Modal, Button } from "react-bootstrap";
import { FaTrash } from "react-icons/fa";

const BACKEND_ORIGIN = `${window.location.protocol}//${window.location.hostname}:5050`;

export default function ImageUploader({ imageUrl, onImageChange, readOnly = false, }) {
  const fileInputRef = useRef();
  const [src, setSrc] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    if (!imageUrl) {
      setSrc("");
      return;
    }
    const absolute = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(imageUrl);
    const full = absolute ? imageUrl : `${BACKEND_ORIGIN}${imageUrl}`;
    setSrc(full);
  }, [imageUrl]);

  const pickFile = () => {
    if (readOnly) return;
    fileInputRef.current.click();
  };
  const onSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    onImageChange(file, URL.createObjectURL(file));
  };

  const handleRemoveClick = (e) => {
    e.stopPropagation();
    setShowConfirm(true);
  };
  const handleConfirmRemove = () => {
    onImageChange(null, "");
    setShowConfirm(false);
  };
  const handleCancelRemove = () => setShowConfirm(false);

  return (
    <>
      <div className="image-upload-container" onClick={pickFile}>
        {src ? (
          <>
            <img
              src={src}
              alt="Preview"
              onError={() => onImageChange(null, "")}
            />
            {!readOnly && (
              <div className="remove-overlay" onClick={handleRemoveClick}>
                <FaTrash />
              </div>
            )}
          </>
        ) : (
          <div className="upload-placeholder">Insert Image</div>
        )}
      </div>

      {!src && !readOnly && (
        <Form.Control
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={onSelect}
          className="d-none"
        />
      )}

      <Modal
        show={showConfirm}
        onHide={handleCancelRemove}
        centered
        className="shadow-lg p-3"
      >
        <Modal.Header
          closeButton
          className="museum-header align-items-center justify-content-center dark-text border-0"
        >
          <Modal.Title className="museum-title dark-text">
            Confirm Remove
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="museum-body dark-text">
          Are you sure you want to remove this image?
        </Modal.Body>
        <Modal.Footer className="museum-footer border-0">
          <Button variant="outline-secondary" onClick={handleCancelRemove}>
            Stay
          </Button>
          <Button variant="danger" onClick={handleConfirmRemove}>
            Remove
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
