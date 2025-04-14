import React from "react";
import IconImage from "./IconImage/IconImage";
import ChevronIcon from "./ChevronIcon";

const SidebarItem = ({ item, isActive, onClick, hasSubmenu, isOpen }) => {
  return (
    <div
      className={`navItem d-flex align-items-center justify-content-between px-3 py-2 w-100 ${
        isActive ? "active" : ""
      }`}
      onClick={() => onClick(item.key, hasSubmenu)}
      role="button"
      aria-haspopup={hasSubmenu}
      aria-expanded={hasSubmenu ? isOpen : undefined}
      aria-label={item.name}
    >
      <div className="d-flex align-items-center">
        <IconImage iconClass={item.icon} />
        <div className="ms-2">{item.name}</div>
      </div>

      {hasSubmenu && (
        <div className="d-flex align-items-center ms-3 pt-1 me-2">
          <ChevronIcon isOpen={isOpen} />
        </div>
      )}
    </div>
  );
};

export default SidebarItem;
