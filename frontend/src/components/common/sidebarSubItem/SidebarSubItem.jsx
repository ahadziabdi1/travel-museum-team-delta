import React from "react";
import IconImage from "@common/IconImage/IconImage";
const SidebarSubItem = ({ sub, isActive, onClick }) => {
  return (
    <div
      className={`navItem subItem d-flex align-items-center px-4 py-2 w-100 ${
        isActive ? "active" : ""
      }`}
      onClick={() => onClick(sub.key)}
      role="button"
      aria-label={sub.name}
    >
      <IconImage iconClass={sub.icon} />
      <div className="ms-2 lh-sm">{sub.name}</div>
    </div>
  );
};

export default SidebarSubItem;
