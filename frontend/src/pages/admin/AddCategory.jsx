import React, { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { createCategoryApi } from "../../api/categoryApi";

const AddCategory = () => {
  const [categoryName, setCategoryName] = useState("");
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
      formData.append("categoryName", categoryName);
      if (image) formData.append("categoryImage", image);
      await createCategoryApi(formData);
      toast.success("Category created successfully");
      navigate("/admin/categories");
    } catch (err) {
      setError(err.response?.data?.message || "Could not create category");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: 480 }}>
      <h2 className="display-font mb-4">Add category</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Category name</Form.Label>
          <Form.Control value={categoryName} onChange={(e) => setCategoryName(e.target.value)} required />
        </Form.Group>
        <Form.Group className="mb-4">
          <Form.Label>Category image</Form.Label>
          <Form.Control type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        </Form.Group>
        <Button type="submit" className="btn-brand" disabled={saving}>
          {saving ? "Creating..." : "Create category"}
        </Button>
      </Form>
    </div>
  );
};

export default AddCategory;
