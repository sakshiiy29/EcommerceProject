import React from "react";
import { Outlet, NavLink, Link } from "react-router-dom";
import { Container, Row, Col, Nav } from "react-bootstrap";
import {
  FiGrid, FiUsers, FiTag, FiFolder, FiBox, FiClipboard, FiStar, FiBarChart2,
} from "react-icons/fi";

const links = [
  { to: "/admin/dashboard", label: "Dashboard", icon: <FiGrid /> },
  { to: "/admin/users", label: "Users", icon: <FiUsers /> },
  { to: "/admin/brands", label: "Brands", icon: <FiTag /> },
  { to: "/admin/categories", label: "Categories", icon: <FiFolder /> },
  { to: "/admin/products", label: "Products", icon: <FiBox /> },
  { to: "/admin/orders", label: "Orders", icon: <FiClipboard /> },
  { to: "/admin/reviews", label: "Reviews", icon: <FiStar /> },
  { to: "/admin/sales-report", label: "Sales report", icon: <FiBarChart2 /> },
];

const AdminLayout = () => (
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

export default AdminLayout;
