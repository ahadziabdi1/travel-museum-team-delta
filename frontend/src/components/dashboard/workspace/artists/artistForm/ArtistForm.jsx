import React from "react";
import GenericForm from "@/components/common/GenericForm/GenericForm";
import { artistPayload } from "@helper/BuildPayload"; 

export default function ArtistForm(props) {
  return (
    <GenericForm
      flag="artists"
      buildPayload={artistPayload}
      {...props}
    />
  );
}
