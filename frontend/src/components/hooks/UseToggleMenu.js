import { useState } from "react";

export default function useToggleMenu() {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (key) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  const isOpen = (key) => openMenu === key;

  return { toggleMenu, isOpen };
}
