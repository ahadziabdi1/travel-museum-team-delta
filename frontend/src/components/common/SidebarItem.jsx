import React from "react";
import { Nav } from "react-bootstrap";
import IconImage from "./IconImage";
import ChevronIcon from "./ChevronIcon";

const SidebarItem = ({ item, isActive, onClick, hasSubmenu, isOpen }) => {
  return (
    <Nav.Link
      href="#"
      className={`navItem d-flex align-items-center justify-content-between ${
        isActive ? "active" : ""
      }`}
      onClick={(e) => {
        e.preventDefault();
        onClick(item.key, hasSubmenu);
      }}
      role="button"
      aria-haspopup={hasSubmenu}
      aria-expanded={hasSubmenu ? isOpen : undefined}
      aria-label={item.name}
    >
      {/* LEFT: icon + label */}
      <div className="d-flex align-items-center">
        <IconImage iconClass={item.icon} />
        <div className="ms-2 text-nowrap">{item.name}</div>
      </div>

      {/* RIGHT: chevron if submenu */}
      {hasSubmenu && (
        <div className="d-flex align-items-center pt-1 me-3">
          <ChevronIcon isOpen={isOpen} />
        </div>
      )}
    </Nav.Link>
  );
};

export default SidebarItem;
