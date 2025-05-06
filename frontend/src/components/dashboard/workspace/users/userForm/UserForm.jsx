// src/components/dashboard/workspace/users/userForm/UserForm.jsx
import React from "react";
import GenericForm from "@/components/common/GenericForm/GenericForm";
import { userPayload } from "@helper/BuildPayload";

export default function UserForm(props) {
  return (
    <GenericForm
      flag="users"
      buildPayload={userPayload}
      {...props}
    />
  );
}
