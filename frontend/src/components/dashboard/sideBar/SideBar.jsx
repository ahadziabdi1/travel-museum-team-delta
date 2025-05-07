import React from "react";
import { Navbar, Nav, Container, Image, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import SidebarItem from "@common/sidebarItem/SidebarItem";
import SidebarSubItem from "@/components/common/sidebarSubItem/SidebarSubItem";

import useIsMobile from "@/hooks/useIsMobile";
import useToggleMenu from "@/hooks/UseToggleMenu";
import { getSidebarLinks } from "@helper/GetSidebarLinks";
import logo from "@assets/images/logo.png";

import { setSelectedTab } from "@features/ui/UISlice";
import { selectSelectedTab } from "@features/ui/UISelectors";
import { selectUserRole } from "@features/auth/AuthSelectors";



export default function Sidebar() {
  const dispatch = useDispatch();
  const active = useSelector(selectSelectedTab);
  const role = useSelector(selectUserRole);
  const isMobile = useIsMobile();
  const { toggleMenu, isOpen } = useToggleMenu();
  const [showMobile, setShowMobile] = React.useState(false);
  const [closing, setClosing] = React.useState(false);

  const { mainLinks, bottomLinks } = getSidebarLinks(role);

  const handleItemClick = (key, hasSubmenu) => {
    dispatch(setSelectedTab(key));
    hasSubmenu ? toggleMenu(key) : setShowMobile(false);
  };

  const handleSubItemClick = (key) => {
    dispatch(setSelectedTab(key));
    setShowMobile(false);
  };

  const handleToggle = () => {
    if (showMobile) {
      setClosing(true);
      setTimeout(() => {
        setShowMobile(false);
        setClosing(false);
      }, 400);
    } else {
      setShowMobile(true);
    }
  };

  const renderLinks = (linkList) =>
    linkList.map((item) => {
      const hasSubmenu = !!item.submenu;
      return (
        <React.Fragment key={item.key}>
          <SidebarItem
            item={item}
            isActive={active === item.key}
            onClick={handleItemClick}
            hasSubmenu={hasSubmenu}
            isOpen={isOpen(item.key)}
          />
          {hasSubmenu &&
            isOpen(item.key) &&
            item.submenu.map((sub) => (
              <SidebarSubItem
                key={sub.key}
                sub={sub}
                isActive={active === sub.key}
                onClick={handleSubItemClick}
              />
            ))}
        </React.Fragment>
      );
    });

  return isMobile ? (
    <Navbar expand="lg" className="bg-sidebar p-0 d-lg-none justify-content-center">
      <Container
        fluid
        className="sidebar d-flex flex-column px-4 py-4 overflow-auto"
      >
        <Image src={logo} alt="Logo" className="mobile-logo" />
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
          <Nav className="flex-column text-start w-100 px-4">
            {renderLinks(mainLinks.concat(bottomLinks))}
          </Nav>
        </div>
      )}
    </Navbar>
  ) : (
    <Container fluid className="sidebar d-flex flex-column px-4 py-4 h-100 overflow-auto">
      <Link to="/" className="mb-4 text-center d-block">
        <Image src={logo} height={55} alt="Logo" />
      </Link>

    
      <Nav className="flex-column flex-grow-1">
  {renderLinks(mainLinks)}
</Nav>

<div className="mt-auto pt-4">
  <Nav className="flex-column">{renderLinks(bottomLinks)}</Nav>
</div>

    </Container>
  );

}


