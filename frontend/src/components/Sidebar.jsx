import React, { useState } from "react";
import { Container, Row, Nav, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import logo from "/images/logo.png";
import styles from "../styles/Sidebar.module.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Sidebar = ({ role, onSelect }) => {
  const adminLinks = [
    { name: "Profile", key: "profile", icon: "bi-person" },
    { name: "Users", key: "users", icon: "bi-people" },
    {
      name: "Exhibitions", key: "exhibitions", icon: "bi-easel",
      submenu: [{ name: "Drafts", key: "drafts", icon: "bi-file-earmark-text" }],
    },
    { name: "Paintings", key: "paintings", icon: "bi-brush" },
    { name: "Museums", key: "museums", icon: "bi-bank" },
    { name: "Home", key: "home", icon: "bi-house" },
  ];

  const curatorLinks = [
    { name: "Profile", key: "profile", icon: "bi-person" },
    {
      name: "Exhibitions", key: "exhibitions", icon: "bi-easel",
      submenu: [{ name: "Drafts", key: "drafts", icon: "bi-file-earmark-text" }],
    },
    { name: "Paintings", key: "paintings", icon: "bi-brush" },
    { name: "Home", key: "home", icon: "bi-house" },
  ];

  const links = role === "admin" ? adminLinks : curatorLinks;
  const [active, setActive] = useState("home");
  const [openSubmenu, setOpenSubmenu] = useState(null);

  const handleClick = (key, hasSubmenu) => {
    setActive(key);
    onSelect?.(key);
    if (hasSubmenu) {
      setOpenSubmenu((prev) => (prev === key ? null : key));
    }
  };

  return (
    <Container fluid className={`min-vh-100 p-4 ${styles.sidebar}`}>
      <Row className="mb-4">
        <Link to="/" className="d-flex align-items-center">
          <Image src={logo} style={{ height: "55px" }} alt="Logo" />
        </Link>
      </Row>

      <Nav className="flex-column">
        {links.map((item) => (
          <React.Fragment key={item.key}>
            <Nav.Link
              href="#"
              className={`${styles.navItem} ${active === item.key ? styles.active : ""}`}
              onClick={(e) => {
                e.preventDefault();
                handleClick(item.key, !!item.submenu);
              }}
            >
              <i className={`bi ${item.icon}`}></i>
              <span>{item.name}</span>
              {item.submenu && (
                <i
                  className={`bi bi-chevron-${openSubmenu === item.key ? "up" : "down"} ms-auto`}
                ></i>
              )}
            </Nav.Link>

            {item.submenu && openSubmenu === item.key && (
              <div className="ms-3">
                {item.submenu.map((sub) => (
                  <Nav.Link
                    key={sub.key}
                    href="#"
                    className={`${styles.navItem} ${active === sub.key ? styles.active : ""}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setActive(sub.key);
                      onSelect?.(sub.key);
                    }}
                  >
                    <i className={`bi ${sub.icon}`}></i>
                    <span>{sub.name}</span>
                  </Nav.Link>
                ))}
              </div>
            )}
          </React.Fragment>
        ))}
      </Nav>
    </Container>
  );
};

export default Sidebar;
