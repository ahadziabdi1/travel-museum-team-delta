import React from "react";
import { Nav } from "react-bootstrap";
import IconImage from "./IconImage";

const SidebarItem = ({ item, isActive, onClick, hasSubmenu, isOpen, ChevronIcon }) => (
  <Nav.Link
    href="#"
    className={`navItem ${isActive ? "active" : ""} d-flex align-items-center justify-content-between`}
    onClick={(e) => {
      e.preventDefault();
      onClick(item.key, hasSubmenu);
    }}
    role="button"
    aria-haspopup={hasSubmenu}
    aria-expanded={hasSubmenu ? isOpen : undefined}
    aria-label={item.name}
  >

    <div className="d-flex align-items-center">
      <IconImage iconClass={item.icon} />
      <span className="ms-2">{item.name}</span>
    </div>

    {hasSubmenu && ChevronIcon && (
      <div className="d-flex align-items-center pt-1 me-3">
        <ChevronIcon isOpen={isOpen} />
      </div>

    )}

  </Nav.Link>
);

export default SidebarItem;
