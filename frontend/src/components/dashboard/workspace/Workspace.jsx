import React from "react";
import { useSelector } from "react-redux";

import { selectSelectedTab } from "@features/ui/UISelectors";
import { selectUser, selectUserRole } from "@features/auth/AuthSelectors";

import Table from "./table/Table";
import TitleText from "@/components/common/sectionTitle/SectionTitle";
import { exhibitionsData, usersData } from "@/data/TableData";


const Workspace = () => {
  const selected = useSelector(selectSelectedTab);
  const user = useSelector(selectUser);
  const role = useSelector(selectUserRole);

  const rawData = {
    exhibitions: exhibitionsData,
    users: usersData,
  };

  const dataToShow = rawData[selected] || [];

  return (
    <div className="wrapper">
      <TitleText className="mb-3">{selected}</TitleText>
      <Table flag={selected} data={dataToShow} role={role} user={user} />
    </div>
  );
};

export default Workspace;
