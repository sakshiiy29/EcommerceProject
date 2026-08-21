import axiosInstance from "./axiosInstance";

export const addToCartApi = (product_id, quantity) =>
  axiosInstance.post("/cart/addToCart", { product_id, quantity });
export const getCartApi = () => axiosInstance.get("/cart/getCart");
export const increaseQuantityApi = (productId) =>
  axiosInstance.put(`/cart/increaseQuantity/${productId}`);
export const decreaseQuantityApi = (productId) =>
  axiosInstance.put(`/cart/decreaseQuantity/${productId}`);
export const updateQuantityApi = (productId, quantity) =>
  axiosInstance.put(`/cart/updateQuantity/${productId}`, { quantity });
export const removeProductApi = (productId) =>
  axiosInstance.delete(`/cart/removeProduct/${productId}`);
export const clearCartApi = () => axiosInstance.delete("/cart/clearCart");
