import React, { useState } from "react";
import { Navbar, Nav, Container, Image, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import ChevronIcon from "../../common/ChevronIcon";
import IconImage from "../../common/IconImage";
import SidebarItem from "../../common/SidebarItem";
import SidebarSubItem from "../../common/SidebarSubItem";
import useIsMobile from "../../hooks/UseIsMobile";
import useToggleMenu from "../../hooks/UseToggleMenu";
import logo from "/images/logo.png";
import { getSidebarLinks } from "../../../helper/GetSidebarLinks";

export default function Sidebar({ role, onSelect }) {
  const [active, setActive] = useState("home");
  const [showMobile, setShowMobile] = useState(false);
  const [closing, setClosing] = useState(false);
  const isMobile = useIsMobile();
  const { toggleMenu, isOpen } = useToggleMenu();

  const links = getSidebarLinks(role);

  const handleItemClick = (key, hasSubmenu) => {
    setActive(key);
    onSelect?.(key);
    hasSubmenu ? toggleMenu(key) : setShowMobile(false);
  };

  const handleSubItemClick = (key) => {
    setActive(key);
    onSelect?.(key);
    setShowMobile(false);
  };

  const handleToggle = () => {
    if (showMobile) {
      setClosing(true);
      setTimeout(() => {
        setShowMobile(false);
        setClosing(false);
      }, 400); // match animation duration
    } else {
      setShowMobile(true);
    }
  };

  const renderLinks = () =>
    links.map((item) => {
      const hasSubmenu = !!item.submenu;
      return (
        <React.Fragment key={item.key}>
          <SidebarItem
            item={item}
            isActive={active === item.key}
            onClick={handleItemClick}
            hasSubmenu={hasSubmenu}
            isOpen={isOpen(item.key)}
            isDesktop={!isMobile}
          />
          {hasSubmenu &&
            isOpen(item.key) &&
            item.submenu.map((sub) => (
              <SidebarSubItem
                key={sub.key}
                sub={sub}
                isActive={active === sub.key}
                onClick={handleSubItemClick}
                isDesktop={!isMobile}
              />
            ))}
        </React.Fragment>
      );
    });

  return (
    <>
      {isMobile ? (
        <Navbar expand="lg" className="bg-sidebar d-lg-none justify-content-center">
          <Container
            fluid
            className="mobile-header d-flex align-items-center justify-content-center pt-3 pb-2"
          >
            <Image src={logo} alt="Travel Museum Logo" className="mobile-logo" />
            <Button
              variant="link"
              onClick={handleToggle}
              className="mobile-icon-button ms-3"
              aria-label="Toggle menu"
            >
              <i className="bi bi-list mobile-burger-icon" />
            </Button>
          </Container>

          {(showMobile || closing) && (
            <div
              className={`mobile-dropdown bg-sidebar py-3 d-flex justify-content-center ${closing ? "slideUp" : "slideDown"
                }`}
            >
              <Nav className="flex-column text-start w-100 px-4">{renderLinks()}</Nav>
            </div>
          )}
        </Navbar>
      ) : (
        <div className="sidebar d-flex flex-column px-4 py-4 bg-sidebar">
          <Link to="/" className="mb-4 text-center">
            <Image src={logo} height={55} alt="Logo" />
          </Link>
          <Nav className="flex-column">{renderLinks()}</Nav>
        </div>
      )}
    </>
  );
}
