import React from "react";
import { Card } from "react-bootstrap";
import IconImage from "@common/IconImage/IconImage";
import { useDispatch } from "react-redux";
import { setSelectedTab } from "@features/ui/UISlice";

const DashboardCard = ({ icon, label, value, tabKey }) => {
  const dispatch = useDispatch();

  const handleClick = () => {
    if (tabKey) dispatch(setSelectedTab(tabKey));
  };

  return (
    <Card className="border-0 shadow-sm mb-3 rounded transition-bg">
      <Card.Body className="d-flex align-items-center justify-content-between px-4 py-3">
        <div className="d-flex align-items-center justify-content-center me-3 fs-3 text-accent-dark">
          <IconImage iconClass={icon} />
        </div>
        <div className="text-end">
          <div className="small text-muted">{label}</div>
          <div className="fw-bold fs-4">{value}</div>
        </div>
      </Card.Body>

      <Card.Footer className="text-end px-4 py-2 bg-transparent">
        <div
          className="fw-medium text-accent-dark transition-all cursor-pointer d-inline-block"
          onClick={handleClick}
        >
          View section
        </div>
      </Card.Footer>
    </Card>
  );
};

export default DashboardCard;