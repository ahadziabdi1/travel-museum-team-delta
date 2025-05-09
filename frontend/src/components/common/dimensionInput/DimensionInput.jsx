// src/components/DimensionInput.jsx
import React from "react";

export default function DimensionInput({ formData, handleChange }) {
  const [w, h] = (formData.dimensions || "").split("×").map(s => s.trim());
  return (
    <div className="d-flex">
      <input
        type="number"
        className="form-control me-1"
        value={w||""}
        placeholder="W"
        onChange={e =>
          handleChange({
            target: {
              name: "dimensions",
              value: `${e.target.value} × ${h||""}`,
            }
          })
        }
      />
      <input
        type="number"
        className="form-control ms-1"
        value={h||""}
        placeholder="H"
        onChange={e =>
          handleChange({
            target: {
              name: "dimensions",
              value: `${w||""} × ${e.target.value}`,
            }
          })
        }
      />
    </div>
  );
}
