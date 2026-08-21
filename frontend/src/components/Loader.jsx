import React from "react";
import { Spinner } from "react-bootstrap";

const Loader = ({ fullPage = false }) => (
  <div
    className={`d-flex justify-content-center align-items-center ${fullPage ? "vh-100" : "py-5"}`}
  >
    <Spinner animation="border" role="status" style={{ color: "var(--color-brand)" }}>
      <span className="visually-hidden">Loading...</span>
    </Spinner>
  </div>
);

export default Loader;
