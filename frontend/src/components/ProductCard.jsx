import React from "react";
import { Link } from "react-router-dom";
import { Badge } from "react-bootstrap";
import { getImageUrl } from "../utils/getImageUrl";
import { calculateFinalPrice } from "../utils/calculatePrice";
import Rating from "./Rating";

const ProductCard = ({ product }) => {
  const finalPrice = calculateFinalPrice(product.price, product.discount);
  const hasDiscount = product.discount > 0;

  return (
    <Link
      to={`/product/${product._id}`}
      className="text-decoration-none text-reset d-block h-100"
    >
      <div className="product-card h-100 d-flex flex-column">
        <div className="position-relative">
          <img src={getImageUrl(product.mainImage)} alt={product.name} />
          {hasDiscount && (
            <Badge className="badge-discount position-absolute top-0 end-0 m-2">
              {product.discount}% OFF
            </Badge>
          )}
          {!product.isAvailable && (
            <Badge bg="secondary" className="position-absolute top-0 start-0 m-2">
              Out of stock
            </Badge>
          )}
        </div>
        <div className="p-3 d-flex flex-column flex-grow-1">
          <div className="text-muted-custom small mb-1">
            {product.brand_id?.brandName}
          </div>
          <div className="fw-semibold mb-1 text-truncate">{product.name}</div>
          <div className="mb-2">
            <Rating value={product.averageRating || 0} count={product.totalReviews || 0} />
          </div>
          <div className="mt-auto d-flex align-items-baseline gap-2">
            <span className="fw-bold fs-5">₹{finalPrice.toLocaleString("en-IN")}</span>
            {hasDiscount && (
              <span className="price-strike small">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
