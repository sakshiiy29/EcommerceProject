import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Navbar, Container, Nav, Badge, NavDropdown } from "react-bootstrap";
import { FiShoppingCart, FiUser } from "react-icons/fi";
import { logout } from "../redux/authSlice";
import SearchBar from "./SearchBar";

const AppNavbar = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { totals } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <Navbar expand="lg" className="brand-navbar py-3" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand-logo">
          ShopiO
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <div className="mx-lg-4 my-2 my-lg-0 flex-grow-1" style={{ maxWidth: 480 }}>
            <SearchBar />
          </div>
          <Nav className="ms-auto align-items-lg-center gap-lg-2">
            <Nav.Link as={Link} to="/shop">
              Shop
            </Nav.Link>

            {isAuthenticated && user?.role === "customer" && (
              <Nav.Link as={Link} to="/cart" className="position-relative">
                <FiShoppingCart size={20} />
                {totals.totalQuantity > 0 && (
                  <Badge bg="danger" pill className="position-absolute top-0 start-100 translate-middle">
                    {totals.totalQuantity}
                  </Badge>
                )}
              </Nav.Link>
            )}

            {!isAuthenticated && (
              <>
                <Nav.Link as={Link} to="/login">
                  Login
                </Nav.Link>
                <Link to="/register" className="btn btn-brand btn-sm ms-lg-2">
                  Sign up
                </Link>
              </>
            )}

            {isAuthenticated && (
              <NavDropdown
                title={
                  <span>
                    <FiUser className="me-1" />
                    {user?.name?.split(" ")[0]}
                  </span>
                }
                id="user-dropdown"
                align="end"
              >
                <NavDropdown.Item as={Link} to="/profile">
                  Profile
                </NavDropdown.Item>

                {user?.role === "customer" && (
                  <NavDropdown.Item as={Link} to="/my-orders">
                    My Orders
                  </NavDropdown.Item>
                )}
                {user?.role === "admin" && (
                  <NavDropdown.Item as={Link} to="/admin/dashboard">
                    Admin Dashboard
                  </NavDropdown.Item>
                )}
                {user?.role === "vendor" && (
                  <NavDropdown.Item as={Link} to="/vendor/dashboard">
                    Vendor Dashboard
                  </NavDropdown.Item>
                )}
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
