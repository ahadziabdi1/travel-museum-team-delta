import React, { useRef, useEffect } from "react";
import { Form } from "react-bootstrap";

const ImageUploader = ({ imageUrl, onImageChange }) => {
  const fileInputRef = useRef();

  useEffect(() => {
    const box = document.querySelector(".upload-box");
    if (box && imageUrl) {
      box.style.backgroundImage = `url(${imageUrl})`;
    } else if (box) {
      box.style.backgroundImage = "none";
    }
  }, [imageUrl]);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    onImageChange(file, previewUrl);
  };

  const handleClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="text-center">
      <div
        className={`upload-box ${imageUrl ? "has-image" : ""}`}
        onClick={handleClick}
      >
        {!imageUrl && (
          <div className="upload-placeholder">Insert Image</div>
        )}
      </div>
      <Form.Control
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleImageSelect}
        className="d-none"
      />
    </div>
  );
};

export default ImageUploader;
