import React from "react";
import { Nav } from "react-bootstrap";
import IconImage from "./IconImage";

const SidebarSubItem = ({ sub, isActive, onClick }) => {
  return (
    <Nav.Link
      href="#"
      className={`navItem ms-4 ${isActive ? "active" : ""}`}
      onClick={(e) => {
        e.preventDefault();
        onClick(sub.key);
      }}
      role="button"
      aria-label={sub.name}
    >
      <div className="d-flex align-items-center">
        <IconImage iconClass={sub.icon} />
        <div className="ms-2 text-nowrap lh-sm">{sub.name}</div>
      </div>
    </Nav.Link>
  );
};

export default SidebarSubItem;
