/**
 * Discount Amount = Price x Discount / 100
 * Final Price = Price - Discount Amount
 */
const calculateDiscountAmount = (price, discount = 0) => {
  return Math.round(((price * discount) / 100) * 100) / 100;
};

const calculateFinalPrice = (price, discount = 0) => {
  const discountAmount = calculateDiscountAmount(price, discount);
  return Math.round((price - discountAmount) * 100) / 100;
};

/**
 * Given an array of cart items shaped like:
 * [{ product, quantity }] where product has price & discount
 * returns totals used across cart/order calculations.
 */
const calculateCartTotals = (items) => {
  let subtotal = 0;
  let totalDiscount = 0;
  let totalQuantity = 0;

  const lineItems = items.map(({ product, quantity }) => {
    const itemTotal = Math.round(product.price * quantity * 100) / 100;
    const itemDiscount = Math.round(calculateDiscountAmount(product.price, product.discount) * quantity * 100) / 100;
    const finalLineTotal = Math.round((itemTotal - itemDiscount) * 100) / 100;

    subtotal += itemTotal;
    totalDiscount += itemDiscount;
    totalQuantity += quantity;

    return {
      product,
      quantity,
      itemTotal,
      itemDiscount,
      finalLineTotal,
    };
  });

  const finalCartAmount = Math.round((subtotal - totalDiscount) * 100) / 100;

  return {
    lineItems,
    subtotal: Math.round(subtotal * 100) / 100,
    totalDiscount: Math.round(totalDiscount * 100) / 100,
    finalCartAmount,
    totalProducts: items.length,
    totalQuantity,
  };
};

module.exports = {
  calculateDiscountAmount,
  calculateFinalPrice,
  calculateCartTotals,
};
