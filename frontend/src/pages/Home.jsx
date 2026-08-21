import React, { useEffect, useState } from "react";
import { Container, Row, Col, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  getFeaturedProductsApi,
  getLatestProductsApi,
  getTopRatedProductsApi,
} from "../api/productApi";
import { getActiveCategoriesApi } from "../api/categoryApi";
import { getActiveBrandsApi } from "../api/brandApi";
import ProductList from "../components/ProductList";
import { getImageUrl } from "../utils/getImageUrl";

const SectionHeader = ({ eyebrow, title, linkTo }) => (
  <div className="d-flex justify-content-between align-items-end mb-3">
    <div>
      <div className="section-eyebrow">{eyebrow}</div>
      <h3 className="display-font mb-0">{title}</h3>
    </div>
    {linkTo && (
      <Link to={linkTo} className="small text-brand fw-semibold text-decoration-none">
        View all →
      </Link>
    )}
  </div>
);

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [latest, setLatest] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAll = async () => {
      try {
        const [f, l, t, c, b] = await Promise.all([
          getFeaturedProductsApi(),
          getLatestProductsApi(),
          getTopRatedProductsApi(),
          getActiveCategoriesApi(),
          getActiveBrandsApi(),
        ]);
        setFeatured(f.data.data);
        setLatest(l.data.data);
        setTopRated(t.data.data);
        setCategories(c.data.data);
        setBrands(b.data.data);
      } catch (err) {
        // handled by empty states below
      } finally {
        setLoading(false);
      }
    };
    loadAll();
  }, []);

  return (
    <>
            {/* Promotional Banner */}
<div
  style={{
    background: "linear-gradient(135deg, #F8FAFC 0%, #EEF6FF 50%, #FFFFFF 100%)",
  }}
>
  <Container className="py-5">
    <Row className="align-items-center">
      <Col md={7}>
        <span className="badge bg-primary px-3 py-2 mb-3">
          ✨ New Collection 2026
        </span>

        <h1
          className="fw-bold mb-3"
          style={{ fontSize: "3rem", color: "#1E293B" }}
        >
          Shop Your Favorite Products with Confidence
        </h1>

        <p
          className="text-secondary mb-4"
          style={{ maxWidth: "520px", fontSize: "18px" }}
        >
          Discover the latest trends, premium brands, and exclusive deals.
          Enjoy secure shopping, fast delivery, and amazing offers every day.
        </p>

        <div className="d-flex gap-3">
          <Link to="/shop" className="btn btn-primary btn-lg px-4">
            Shop Now
          </Link>

      
        </div>
      </Col>

      <Col md={5} className="text-center">
        <img
          src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=700"
          alt="Shopping"
          className="img-fluid"
          style={{
            maxHeight: "380px",
            borderRadius: "20px",
          }}
        />
      </Col>
    </Row>
  </Container>

      <Container className="py-5">
        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" />
          </div>
        ) : (
          <>
            {/* Active categories */}
            {categories.length > 0 && (
              <section className="mb-5">
                <SectionHeader eyebrow="Browse" title="Shop by category" />
                <Row className="g-3">
                  {categories.slice(0, 6).map((c) => (
                    <Col key={c._id} xs={6} md={4} lg={2}>
                      <Link
                        to={`/shop?category=${c._id}`}
                        className="d-block text-center text-decoration-none text-reset"
                      >
                        <div
                          className="rounded-3 overflow-hidden mb-2"
                          style={{ aspectRatio: "1/1", background: "#f2f0ec" }}
                        >
                          {c.categoryImage && (
                            <img
                              src={getImageUrl(c.categoryImage)}
                              alt={c.categoryName}
                              className="w-100 h-100"
                              style={{ objectFit: "cover" }}
                            />
                          )}
                        </div>
                        <span className="small fw-semibold">{c.categoryName}</span>
                      </Link>
                    </Col>
                  ))}
                </Row>
              </section>
            )}

            {/* Popular brands */}
            {brands.length > 0 && (
              <section className="mb-5">
                <SectionHeader eyebrow="Trusted names" title="Popular brands" />
                <div className="d-flex flex-wrap gap-3">
                  {brands.slice(0, 8).map((b) => (
                    <Link
                      key={b._id}
                      to={`/shop?brand=${b._id}`}
                      className="border rounded-3 px-3 py-2 text-decoration-none text-reset small fw-semibold"
                    >
                      {b.brandName}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Featured products */}
            {featured.length > 0 && (
              <section className="mb-5">
                <SectionHeader eyebrow="Curated" title="Featured products" linkTo="/shop" />
                <ProductList products={featured} />
              </section>
            )}

            {/* Latest products */}
            <section className="mb-5">
              <SectionHeader eyebrow="Just in" title="Latest arrivals" linkTo="/shop?sort=newest" />
              <ProductList products={latest} />
            </section>

            {/* Top rated products */}
            {topRated.length > 0 && (
              <section className="mb-5">
                <SectionHeader eyebrow="Customer favorites" title="Top rated" linkTo="/shop?sort=rating" />
                <ProductList products={topRated} />
              </section>
            )}
          </>
        )}
      </Container>
      </div>
    </>
  );
};

export default Home;
