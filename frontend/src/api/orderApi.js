import axiosInstance from "./axiosInstance";

export const placeOrderApi = (data) => axiosInstance.post("/orders/placeOrder", data);
export const getMyOrdersApi = () => axiosInstance.get("/orders/getMyOrders");
export const getOrderByIdApi = (id) => axiosInstance.get(`/orders/getOrderById/${id}`);
export const cancelOrderApi = (id) => axiosInstance.put(`/orders/cancelOrder/${id}`);
export const getAllOrdersApi = () => axiosInstance.get("/orders/getAllOrders");
export const updateOrderStatusApi = (id, orderStatus) =>
  axiosInstance.put(`/orders/updateOrderStatus/${id}`, { orderStatus });
export const getVendorOrdersApi = () => axiosInstance.get("/orders/getVendorOrders");
