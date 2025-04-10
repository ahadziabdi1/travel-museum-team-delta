import React from "react";
import { Card } from "react-bootstrap";
import LogisticsForm from "../logisticsForm/LogisticsForm";
import LogisticsTable from "../logisticsTable/LogisticsTable";
import { useLogistics } from "@/hooks/useLogistics";

const Logistics = () => {
  const logisticsHook = useLogistics(); 

  return (
    <div className="mb-4">
      <Card className="p-4 shadow-sm">
        <LogisticsForm {...logisticsHook} />
      </Card>

      <div className="mt-4">
        <LogisticsTable logisticsData={logisticsHook.logisticsData} />
      </div>
    </div>
  );
};

export default Logistics;
