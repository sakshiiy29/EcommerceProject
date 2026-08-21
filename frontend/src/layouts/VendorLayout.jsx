import React from "react";
import { Outlet, NavLink, Link } from "react-router-dom";
import { Container, Row, Col, Nav } from "react-bootstrap";
import { FiGrid, FiBox, FiPlusCircle, FiClipboard } from "react-icons/fi";

const links = [
  { to: "/vendor/dashboard", label: "Dashboard", icon: <FiGrid /> },
  { to: "/vendor/products", label: "My Products", icon: <FiBox /> },
  { to: "/vendor/products/add", label: "Add Product", icon: <FiPlusCircle /> },
  { to: "/vendor/orders", label: "Orders", icon: <FiClipboard /> },
];

const VendorLayout = () => (
  <Container fluid className="py-4">
    <Row>
      <Col md={3} lg={2} className="mb-4">
        <Link to="/" className="brand-logo d-block mb-4 ps-2">
          ShopiO
        </Link>
        <Nav className="flex-column sidebar-nav gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/vendor/products"}
              className={({ isActive }) => `nav-link d-flex align-items-center gap-2 ${isActive ? "active" : ""}`}
            >
              {l.icon} {l.label}
            </NavLink>
          ))}
        </Nav>
      </Col>
      <Col md={9} lg={10}>
        <Outlet />
      </Col>
    </Row>
  </Container>
);

export default VendorLayout;
