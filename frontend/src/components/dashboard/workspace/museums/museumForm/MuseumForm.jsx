import React from "react";
import GenericForm from "@/components/common/GenericForm/GenericForm";
import { museumPayload } from "@helper/BuildPayload"; 

export default function MuseumForm(props) {
  return (
    <GenericForm
      flag="museums"
      buildPayload={museumPayload}
      {...props}
    />
  );
}
