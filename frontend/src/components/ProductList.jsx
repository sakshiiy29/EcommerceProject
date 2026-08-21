import React from "react";
import { Row, Col } from "react-bootstrap";
import ProductCard from "./ProductCard";
import Loader from "./Loader";

const ProductList = ({ products, loading }) => {
  if (loading) return <Loader />;

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-5 text-muted-custom">
        <p className="mb-0">No products found. Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <Row className="g-4">
      {products.map((product) => (
        <Col key={product._id} xs={12} sm={6} lg={4} xl={3}>
          <ProductCard product={product} />
        </Col>
      ))}
    </Row>
  );
};

export default ProductList;
