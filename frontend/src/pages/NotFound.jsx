import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";

const NotFound = () => (
  <Container className="py-5 text-center">
    <h1 className="display-font" style={{ fontSize: "4rem" }}>404</h1>
    <p className="text-muted-custom mb-4">The page you're looking for doesn't exist.</p>
    <Link to="/" className="btn btn-brand">
      Back to home
    </Link>
  </Container>
);

export default NotFound;
