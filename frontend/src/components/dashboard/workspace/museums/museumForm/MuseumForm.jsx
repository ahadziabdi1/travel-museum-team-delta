// src/components/dashboard/workspace/museums/museumForm/MuseumForm.jsx
import React from "react";
import GenericForm from "@/components/common/GenericForm/GenericForm";
import { museumPayload } from "@helper/BuildPayload";  // ← the helper you just wrote

export default function MuseumForm(props) {
  return (
    <GenericForm
      flag="museums"
      buildPayload={museumPayload}
      {...props}
    />
  );
}
