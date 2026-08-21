import axiosInstance from "./axiosInstance";

export const createProductApi = (formData) =>
  axiosInstance.post("/products/createProduct", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const getAllProductsApi = (params) => axiosInstance.get("/products/getAllProducts", { params });
export const getProductByIdApi = (id) => axiosInstance.get(`/products/getProductById/${id}`);
export const updateProductApi = (id, formData) =>
  axiosInstance.put(`/products/updateProduct/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const deleteProductApi = (id) => axiosInstance.delete(`/products/deleteProduct/${id}`);
export const getProductsByCategoryApi = (id) =>
  axiosInstance.get(`/products/getProductsByCategory/${id}`);
export const getProductsByBrandApi = (id) => axiosInstance.get(`/products/getProductsByBrand/${id}`);
export const getMyProductsApi = () => axiosInstance.get("/products/getMyProducts");
export const getFeaturedProductsApi = () => axiosInstance.get("/products/getFeaturedProducts");
export const getLatestProductsApi = () => axiosInstance.get("/products/getLatestProducts");
export const getTopRatedProductsApi = () => axiosInstance.get("/products/getTopRatedProducts");
export const searchProductsApi = (query) => axiosInstance.get("/products/search", { params: { query } });
export const filterProductsApi = (params) => axiosInstance.get("/products/filter", { params });
export const sortProductsApi = (params) => axiosInstance.get("/products/sort", { params });
