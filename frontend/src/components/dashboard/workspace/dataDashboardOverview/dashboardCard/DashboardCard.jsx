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
    <Card className="dashboard-card border-0 shadow-sm mb-3">
      <Card.Body className="d-flex align-items-center justify-content-between px-4 py-3">
        <div className="dashboard-icon-wrapper me-3 fs-3">
          <IconImage iconClass={icon} />
        </div>
        <div className="text-end">
          <div className="small text-muted">{label}</div>
          <div className="fw-bold fs-4">{value}</div>
        </div>
      </Card.Body>

      <Card.Footer className="text-end px-4 py-2">
        <div className="view-section-link fs-6" onClick={handleClick}>
          View section
        </div>
      </Card.Footer>
    </Card>
  );
};

export default DashboardCard;
