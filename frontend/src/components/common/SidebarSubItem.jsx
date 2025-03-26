import React from "react";
import { Nav } from "react-bootstrap";
import IconImage from "./IconImage";

const SidebarSubItem = ({ sub, isActive, onClick }) => (
  <Nav.Link
    href="#"
    className={`sidebar-item ms-3 ${isActive ? "active" : ""}`}
    onClick={(e) => {
      e.preventDefault();
      onClick(sub.key);
    }}
  >
    <IconImage iconClass={sub.icon} />
    <span className="ms-2">{sub.name}</span>
  </Nav.Link>
);

export default SidebarSubItem;
