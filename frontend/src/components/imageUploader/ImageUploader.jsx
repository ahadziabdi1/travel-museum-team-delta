// src/components/ImageUploader/ImageUploader.jsx
import React, { useRef, useEffect, useState } from "react";
import { Form } from "react-bootstrap";

// Hard‑code your backend origin (no .env needed)
const BACKEND_ORIGIN = `${window.location.protocol}//${window.location.hostname}:5050`;

export default function ImageUploader({ imageUrl, onImageChange }) {
  const fileInputRef = useRef();
  const [src, setSrc] = useState("");

  useEffect(() => {
    if (!imageUrl) {
      setSrc("");
      return;
    }

    // If it starts with a scheme (http:, https:, blob:, data:), leave it
    const absolute = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(imageUrl);
    const full = absolute
      ? imageUrl
      : `${BACKEND_ORIGIN}${imageUrl}`;
    setSrc(full);
  }, [imageUrl]);

  const pickFile = () => fileInputRef.current.click();
  const onSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    onImageChange(file, URL.createObjectURL(file));
  };

  return (
    <>
      <div className="image-upload-container" onClick={pickFile}>
        {src ? (
          <img
            src={src}
            alt="Preview"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            onError={() => setSrc("")}
          />
        ) : (
          <div className="upload-placeholder">Insert Image</div>
        )}
      </div>
      <Form.Control
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={onSelect}
        className="d-none"
      />
    </>
  );
}
