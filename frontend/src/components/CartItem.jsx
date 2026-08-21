import React from "react";
import { Link } from "react-router-dom";
import { FiPlus, FiMinus, FiTrash2 } from "react-icons/fi";
import { getImageUrl } from "../utils/getImageUrl";
import { calculateFinalPrice } from "../utils/calculatePrice";

const CartItem = ({ item, onIncrease, onDecrease, onRemove }) => {
  const product = item.product_id;
  if (!product) return null;

  const finalPrice = calculateFinalPrice(product.price, product.discount);
  const lineTotal = Math.round(finalPrice * item.quantity * 100) / 100;

  return (
    <div className="d-flex align-items-center gap-3 py-3 border-bottom">
      <img
        src={getImageUrl(product.mainImage)}
        alt={product.name}
        style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 8 }}
      />
      <div className="flex-grow-1">
        <Link to={`/product/${product._id}`} className="text-reset text-decoration-none fw-semibold">
          {product.name}
        </Link>
        <div className="text-muted-custom small">
          ₹{finalPrice.toLocaleString("en-IN")} each
        </div>
        <div className="d-flex align-items-center gap-2 mt-2">
          <button className="btn btn-sm btn-outline-secondary" onClick={() => onDecrease(product._id)}>
            <FiMinus size={12} />
          </button>
          <span>{item.quantity}</span>
          <button className="btn btn-sm btn-outline-secondary" onClick={() => onIncrease(product._id)}>
            <FiPlus size={12} />
          </button>
          <button
            className="btn btn-sm btn-link text-danger ms-2"
            onClick={() => onRemove(product._id)}
          >
            <FiTrash2 size={14} /> Remove
          </button>
        </div>
      </div>
      <div className="fw-bold">₹{lineTotal.toLocaleString("en-IN")}</div>
    </div>
  );
};

export default CartItem;
