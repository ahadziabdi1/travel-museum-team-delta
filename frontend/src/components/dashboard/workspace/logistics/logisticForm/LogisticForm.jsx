import React from "react";
import GenericForm from "@/components/common/GenericForm/GenericForm";
import { buildLogisticsPayload } from "@/helper/BuildPayload";

export default function LogisticsForm(props) {
  return (
    <GenericForm
      flag="logistics"
      buildPayload={buildLogisticsPayload}
      {...props}
    />
  );
}
