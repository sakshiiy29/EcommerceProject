import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const Rating = ({ value = 0, count, size = 14 }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (value >= i) {
      stars.push(<FaStar key={i} size={size} />);
    } else if (value >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} size={size} />);
    } else {
      stars.push(<FaRegStar key={i} size={size} />);
    }
  }

  return (
    <span className="rating-stars d-inline-flex align-items-center gap-1">
      <span className="d-inline-flex gap-1">{stars}</span>
      {typeof count === "number" && (
        <span className="text-muted-custom small ms-1">({count})</span>
      )}
    </span>
  );
};

export default Rating;
