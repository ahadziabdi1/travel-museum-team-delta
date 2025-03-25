import React, { useState } from "react";
import { Container, Row, Nav, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import SidebarItem from "./common/SidebarItem";
import SidebarSubItem from "./common/SidebarSubItem";
import ChevronIcon from "./common/ChevronIcon";
import useToggleMenu from "./hooks/UseToggleMenu";
import logo from "/images/logo.png";

const Sidebar = ({ role, onSelect }) => {
  const adminLinks = [
    { name: "Users", key: "users", icon: "bi-people" },
    {
      name: "Exhibitions", key: "exhibitions", icon: "bi-easel",
      submenu: [{ name: "Drafts", key: "drafts", icon: "bi-file-earmark-text" }],
    },
    { name: "Paintings", key: "paintings", icon: "bi-brush" },
    { name: "Logistics", key: "logistics", icon: "bi-truck" },
    { name: "Museums", key: "museums", icon: "bi-bank" },
    { name: "Edit", key: "edit", icon: "bi-pencil-square" },
    { name: "Home", key: "home", icon: "bi-house" },
  ];

  const curatorLinks = [
    {
      name: "Exhibitions", key: "exhibitions", icon: "bi-easel",
      submenu: [{ name: "Drafts", key: "drafts", icon: "bi-file-earmark-text" }],
    },
    { name: "Paintings", key: "paintings", icon: "bi-brush" },
    { name: "Logistics", key: "logistics", icon: "bi-truck" },
    { name: "Home", key: "home", icon: "bi-house" },
  ];

  const links = role === "admin" ? adminLinks : curatorLinks;

  const [active, setActive] = useState("home");
  const { toggleMenu, isOpen } = useToggleMenu();

  const handleClick = (key, hasSubmenu) => {
    setActive(key);
    onSelect?.(key);
    if (hasSubmenu) toggleMenu(key);
  };

  const handleSubClick = (key) => {
    setActive(key);
    onSelect?.(key);
  };

  return (
    <Container fluid className="min-vh-100 p-4 sidebar">
      <Row className="mb-4">
        <Link to="/" className="d-flex align-items-center">
          <Image src={logo} alt="Logo" height={55} />
        </Link>
      </Row>

      <Nav className="flex-column">
        {links.map((item) => (
          <React.Fragment key={item.key}>
            <SidebarItem
              item={item}
              isActive={active === item.key}
              onClick={handleClick}
              hasSubmenu={!!item.submenu}
              isOpen={isOpen(item.key)}
              ChevronIcon={ChevronIcon}
            />
            {item.submenu && isOpen(item.key) && item.submenu.map((sub) => (
              <SidebarSubItem
                key={sub.key}
                sub={sub}
                isActive={active === sub.key}
                onClick={handleSubClick}
              />
            ))}
          </React.Fragment>
        ))}
      </Nav>
    </Container>
  );
};

export default Sidebar;
