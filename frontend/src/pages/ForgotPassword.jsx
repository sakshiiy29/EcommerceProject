import React, { useState } from "react";
import { Container, Form, Button, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";
import { forgotPasswordApi } from "../api/authApi";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await forgotPasswordApi({ email });
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: 440 }}>
      <h2 className="display-font mb-1">Reset your password</h2>
      <p className="text-muted-custom mb-4">
        Enter your email and we'll send you a reset link.
      </p>

      {message && <Alert variant="info">{message}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-4">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Form.Group>
        <Button type="submit" className="btn-brand w-100" disabled={loading}>
          {loading ? "Sending..." : "Send reset link"}
        </Button>
      </Form>

      <p className="text-center mt-4 small">
        <Link to="/login">Back to login</Link>
      </p>
    </Container>
  );
};

export default ForgotPassword;
