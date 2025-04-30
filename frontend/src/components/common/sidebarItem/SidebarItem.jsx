import React from "react";
import { useNavigate } from "react-router-dom";
import IconImage from "@common/IconImage/IconImage";
import ChevronIcon from "@common/chevronIcon/ChevronIcon";

const SidebarItem = ({ item, isActive, onClick, hasSubmenu, isOpen }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (item.path) {
      navigate(item.path);
    }
    onClick(item.key, hasSubmenu); 
  };

  return (
    <div
      className={`navItem d-flex align-items-center justify-content-between px-3 py-2 w-100 ${
        isActive ? "active" : ""
      }`}
      onClick={handleClick}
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
