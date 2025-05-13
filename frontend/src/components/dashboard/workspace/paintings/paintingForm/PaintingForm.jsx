import React from "react";
import GenericForm from "@/components/common/GenericForm/GenericForm";
import { paintingPayload } from "@/helper/BuildPayload";

export default function PaintingForm(props) {
  return (
    <GenericForm
      flag="paintings"
      buildPayload={paintingPayload}
      {...props}
    />
  );
}
