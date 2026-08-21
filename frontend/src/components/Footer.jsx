import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="footer-custom mt-5">
    <Container>
      <Row className="gy-4">
        <Col md={4}>
          <div className="brand-logo text-white mb-2">ShopiO</div>
          <p className="small mb-0">
            A multi-vendor marketplace where curated brands meet everyday shoppers.
          </p>
        </Col>
        <Col md={4}>
          <h6 className="text-white">Shop</h6>
          <ul className="list-unstyled small">
            <li><Link to="/shop" className="text-decoration-none text-reset">All products</Link></li>
            <li><Link to="/my-orders" className="text-decoration-none text-reset">Track orders</Link></li>
          </ul>
        </Col>
        <Col md={4}>
          <h6 className="text-white">Account</h6>
          <ul className="list-unstyled small">
            <li><Link to="/login" className="text-decoration-none text-reset">Login</Link></li>
            <li><Link to="/register" className="text-decoration-none text-reset">Create account</Link></li>
          </ul>
        </Col>
      </Row>
      <hr className="border-secondary my-4" />
      <p className="small mb-0 text-center">© {new Date().getFullYear()} ShopiO. All rights reserved.</p>
    </Container>
  </footer>
);

export default Footer;
