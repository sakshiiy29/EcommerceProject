import React, { useEffect, useState, useCallback } from "react";
import { Container, Row, Col, Form } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import {
  getAllProductsApi,
  searchProductsApi,
  filterProductsApi,
  sortProductsApi,
} from "../api/productApi";
import ProductFilter from "../components/ProductFilter";
import ProductList from "../components/ProductList";

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "",
    brand: searchParams.get("brand") || "",
    minPrice: "",
    maxPrice: "",
    rating: "",
  });
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "newest");
  const searchQuery = searchParams.get("search") || "";

  const hasActiveFilters =
    filters.category || filters.brand || filters.minPrice || filters.maxPrice || filters.rating;

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      if (searchQuery) {
        const res = await searchProductsApi(searchQuery);
        setProducts(res.data.data);
        setTotalPages(1);
      } else if (hasActiveFilters) {
        const res = await filterProductsApi(filters);
        setProducts(res.data.data);
        setTotalPages(1);
      } else if (sortBy && sortBy !== "newest") {
        const [sortField, order] = sortBy.includes(":") ? sortBy.split(":") : [sortBy, "asc"];
        const res = await sortProductsApi({ sortBy: sortField, order });
        setProducts(res.data.data);
        setTotalPages(1);
      } else {
        const res = await getAllProductsApi({ page, limit: 12 });
        setProducts(res.data.data);
        setTotalPages(res.data.pagination?.totalPages || 1);
      }
    } catch (err) {
      setProducts([]);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, filters, sortBy, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleFilterChange = (partial) => {
    setFilters((prev) => ({ ...prev, ...partial }));
    setPage(1);
  };

  const handleReset = () => {
    setFilters({ category: "", brand: "", minPrice: "", maxPrice: "", rating: "" });
    setSearchParams({});
  };

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h2 className="display-font mb-0">
            {searchQuery ? `Results for "${searchQuery}"` : "All products"}
          </h2>
        </div>
        <Form.Select
          style={{ width: 220 }}
          size="sm"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="price:asc">Price: low to high</option>
          <option value="price:desc">Price: high to low</option>
          <option value="rating">Highest rating</option>
          <option value="discount">Highest discount</option>
        </Form.Select>
      </div>

      <Row>
        <Col lg={3} className="mb-4">
          <ProductFilter filters={filters} onChange={handleFilterChange} onReset={handleReset} />
        </Col>
        <Col lg={9}>
          <ProductList products={products} loading={loading} />

          {!hasActiveFilters && !searchQuery && totalPages > 1 && (
            <div className="d-flex justify-content-center gap-2 mt-4">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  className={`btn btn-sm ${p === page ? "btn-brand" : "btn-outline-secondary"}`}
                  onClick={() => setPage(p)}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Shop;
