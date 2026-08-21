import React, { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { createBrandApi } from "../../api/brandApi";

const AddBrand = () => {
  const [brandName, setBrandName] = useState("");
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append("brandName", brandName);
      if (image) formData.append("brandImage", image);
      await createBrandApi(formData);
      toast.success("Brand created successfully");
      navigate("/admin/brands");
    } catch (err) {
      setError(err.response?.data?.message || "Could not create brand");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: 480 }}>
      <h2 className="display-font mb-4">Add brand</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Brand name</Form.Label>
          <Form.Control value={brandName} onChange={(e) => setBrandName(e.target.value)} required />
        </Form.Group>
        <Form.Group className="mb-4">
          <Form.Label>Brand image</Form.Label>
          <Form.Control type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        </Form.Group>
        <Button type="submit" className="btn-brand" disabled={saving}>
          {saving ? "Creating..." : "Create brand"}
        </Button>
      </Form>
    </div>
  );
};

export default AddBrand;
