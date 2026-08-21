export const calculateDiscountAmount = (price, discount = 0) => {
  return Math.round(((price * discount) / 100) * 100) / 100;
};

export const calculateFinalPrice = (price, discount = 0) => {
  return Math.round((price - calculateDiscountAmount(price, discount)) * 100) / 100;
};

export const formatCurrency = (amount) => {
  return `₹${Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};
