import React, { useRef, useEffect, useState } from "react";
import { Form, Modal, Button } from "react-bootstrap";
import { FaTrash } from "react-icons/fa";


const BACKEND_ORIGIN = `${window.location.protocol}//${window.location.hostname}:5050`;

export default function ImageUploader({ imageUrl, onImageChange, readOnly = false, allowUrl = true }) {
  const fileInputRef = useRef();
  const [src, setSrc] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    if (!imageUrl) return setSrc("");

    const isAbsolute = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(imageUrl);
    const isPublic = imageUrl.startsWith("/assets/") || imageUrl.startsWith("/images/");

    if (isAbsolute || isPublic) {
      setSrc(imageUrl);
    } else {
      setSrc(`${BACKEND_ORIGIN}${imageUrl}`);
    }
  }, [imageUrl]);


  const pickFile = () => { if (!readOnly) fileInputRef.current.click(); };
  const onSelect = e => {
    const file = e.target.files[0];
    if (!file) return;
    onImageChange(file, URL.createObjectURL(file));
  };

  const askRemove = e => { e.stopPropagation(); setShowConfirm(true); };
  const confirmRemove = () => { onImageChange(null, ""); setShowConfirm(false); };
  const cancelRemove = () => setShowConfirm(false);

  const handleUrlPaste = e => {
    onImageChange(null, e.target.value);
  };

  return (
    <>
      <div className="uploader-wrapper d-flex flex-column h-100">
        <div
          className="image-box flex-grow-1 w-100 position-relative mb-2"
          onClick={pickFile}
        >
          {src ? (
            <>
              <img src={src} alt="Preview" className="image-preview" />
              {!readOnly && (
                <div className="remove-overlay" onClick={askRemove}>
                  <FaTrash size="1.2rem" color="white" />
                </div>
              )}
            </>
          ) : (
            <div className="placeholder d-flex align-items-center justify-content-center h-100 text-muted">
              Insert Image
            </div>
          )}
        </div>

        {!readOnly && !src && allowUrl && (
          <Form.Control
            type="text"
            placeholder="Paste image URL..."
            onChange={handleUrlPaste}
          />
        )}

        {/* hidden file input */}
        {!readOnly && (
          <Form.Control
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={onSelect}
            className="d-none"
          />
        )}
      </div>

      <Modal show={showConfirm} onHide={cancelRemove} centered>
        <Modal.Header closeButton>
          <Modal.Title>Remove Image?</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this image?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={cancelRemove}>Cancel</Button>
          <Button className="btn-brown" onClick={confirmRemove}>Delete</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
