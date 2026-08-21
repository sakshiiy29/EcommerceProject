import React, { useEffect, useState } from "react";
import { Form, Button, Alert, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { getActiveCategoriesApi } from "../api/categoryApi";
import { getActiveBrandsApi } from "../api/brandApi";
import { createProductApi, updateProductApi } from "../api/productApi";

const emptyForm = {
  name: "",
  description: "",
  category_id: "",
  brand_id: "",
  price: "",
  discount: "0",
  quantity: "",
};

/**
 * If `product` is passed, the form operates in edit mode (PUT), otherwise create mode (POST).
 * `redirectTo` controls where the user lands after a successful save.
 */
const ProductForm = ({ product, redirectTo }) => {
  const [form, setForm] = useState(emptyForm);
  const [mainImage, setMainImage] = useState(null);
  const [productImages, setProductImages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    getActiveCategoriesApi().then((res) => setCategories(res.data.data)).catch(() => {});
    getActiveBrandsApi().then((res) => setBrands(res.data.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || "",
        description: product.description || "",
        category_id: product.category_id?._id || product.category_id || "",
        brand_id: product.brand_id?._id || product.brand_id || "",
        price: product.price ?? "",
        discount: product.discount ?? "0",
        quantity: product.quantity ?? "",
      });
    }
  }, [product]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!product && !mainImage) {
      setError("Main image is required");
      return;
    }

    setSaving(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => formData.append(key, value));
      if (mainImage) formData.append("mainImage", mainImage);
      productImages.forEach((file) => formData.append("productImages", file));

      if (product) {
        await updateProductApi(product._id, formData);
        toast.success("Product updated successfully");
      } else {
        await createProductApi(formData);
        toast.success("Product created successfully");
      }
      navigate(redirectTo);
    } catch (err) {
      setError(err.response?.data?.message || "Could not save product");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: 640 }}>
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Product name</Form.Label>
          <Form.Control name="name" value={form.name} onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Row className="g-3 mb-3">
          <Col md={6}>
            <Form.Label>Category</Form.Label>
            <Form.Select name="category_id" value={form.category_id} onChange={handleChange} required>
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.categoryName}
                </option>
              ))}
            </Form.Select>
          </Col>
          <Col md={6}>
            <Form.Label>Brand</Form.Label>
            <Form.Select name="brand_id" value={form.brand_id} onChange={handleChange} required>
              <option value="">Select brand</option>
              {brands.map((b) => (
                <option key={b._id} value={b._id}>
                  {b.brandName}
                </option>
              ))}
            </Form.Select>
          </Col>
        </Row>

        <Row className="g-3 mb-3">
          <Col md={4}>
            <Form.Label>Price (₹)</Form.Label>
            <Form.Control
              type="number"
              step="0.01"
              min="0.01"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
            />
          </Col>
          <Col md={4}>
            <Form.Label>Discount (%)</Form.Label>
            <Form.Control
              type="number"
              min="0"
              max="100"
              name="discount"
              value={form.discount}
              onChange={handleChange}
            />
          </Col>
          <Col md={4}>
            <Form.Label>Quantity</Form.Label>
            <Form.Control
              type="number"
              min="0"
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
              required
            />
          </Col>
        </Row>

        <Form.Group className="mb-3">
          <Form.Label>Main image {product && "(leave empty to keep current)"}</Form.Label>
          <Form.Control type="file" accept="image/*" onChange={(e) => setMainImage(e.target.files[0])} />
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label>Additional images {product && "(leave empty to keep current)"}</Form.Label>
          <Form.Control
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setProductImages(Array.from(e.target.files))}
          />
        </Form.Group>

        <Button type="submit" className="btn-brand" disabled={saving}>
          {saving ? "Saving..." : product ? "Save changes" : "Create product"}
        </Button>
      </Form>
    </div>
  );
};

export default ProductForm;
