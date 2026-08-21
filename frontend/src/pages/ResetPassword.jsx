import React, { useState } from "react";
import { Container, Form, Button, Alert } from "react-bootstrap";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { resetPasswordApi } from "../api/authApi";

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const [token, setToken] = useState(searchParams.get("token") || "");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await resetPasswordApi({ token, newPassword });
      toast.success("Password reset successfully. Please log in.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Could not reset password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: 440 }}>
      <h2 className="display-font mb-1">Set a new password</h2>
      <p className="text-muted-custom mb-4">
        Paste the reset code from your email below.
      </p>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Reset code</Form.Label>
          <Form.Control value={token} onChange={(e) => setToken(e.target.value)} required />
        </Form.Group>
        <Form.Group className="mb-4">
          <Form.Label>New password</Form.Label>
          <Form.Control
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            minLength={6}
            required
          />
        </Form.Group>
        <Button type="submit" className="btn-brand w-100" disabled={loading}>
          {loading ? "Resetting..." : "Reset password"}
        </Button>
      </Form>
    </Container>
  );
};

export default ResetPassword;
