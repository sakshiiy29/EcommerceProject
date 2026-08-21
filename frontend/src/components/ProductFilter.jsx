import React, { useEffect, useState } from "react";
import { Form, Button } from "react-bootstrap";
import { getActiveCategoriesApi } from "../api/categoryApi";
import { getActiveBrandsApi } from "../api/brandApi";

const ProductFilter = ({ filters, onChange, onReset }) => {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    getActiveCategoriesApi().then((res) => setCategories(res.data.data)).catch(() => {});
    getActiveBrandsApi().then((res) => setBrands(res.data.data)).catch(() => {});
  }, []);

  const handleField = (field) => (e) => onChange({ [field]: e.target.value });

  return (
    <div className="p-3 border rounded-3 bg-white">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h6 className="mb-0">Filters</h6>
        <Button variant="link" size="sm" className="text-decoration-none p-0" onClick={onReset}>
          Reset
        </Button>
      </div>

      <Form.Group className="mb-3">
        <Form.Label className="small fw-semibold">Category</Form.Label>
        <Form.Select size="sm" value={filters.category} onChange={handleField("category")}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.categoryName}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label className="small fw-semibold">Brand</Form.Label>
        <Form.Select size="sm" value={filters.brand} onChange={handleField("brand")}>
          <option value="">All brands</option>
          {brands.map((b) => (
            <option key={b._id} value={b._id}>
              {b.brandName}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label className="small fw-semibold">Price range</Form.Label>
        <div className="d-flex gap-2">
          <Form.Control
            size="sm"
            type="number"
            placeholder="Min"
            value={filters.minPrice}
            onChange={handleField("minPrice")}
          />
          <Form.Control
            size="sm"
            type="number"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={handleField("maxPrice")}
          />
        </div>
      </Form.Group>

      <Form.Group>
        <Form.Label className="small fw-semibold">Minimum rating</Form.Label>
        <Form.Select size="sm" value={filters.rating} onChange={handleField("rating")}>
          <option value="">Any rating</option>
          <option value="4">4 stars & up</option>
          <option value="3">3 stars & up</option>
          <option value="2">2 stars & up</option>
          <option value="1">1 star & up</option>
        </Form.Select>
      </Form.Group>
    </div>
  );
};

export default ProductFilter;
