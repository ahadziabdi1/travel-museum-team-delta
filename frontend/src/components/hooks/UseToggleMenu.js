import { useState } from "react";

const useToggleMenu = () => {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (key) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  const isOpen = (key) => openMenu === key;

  return { toggleMenu, isOpen };
};

export default useToggleMenu;
