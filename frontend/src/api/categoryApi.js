import axiosInstance from "./axiosInstance";

export const createCategoryApi = (formData) =>
  axiosInstance.post("/categories/createCategory", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const getAllCategoriesApi = () => axiosInstance.get("/categories/getAllCategories");
export const getActiveCategoriesApi = () => axiosInstance.get("/categories/getActiveCategories");
export const getCategoryByIdApi = (id) => axiosInstance.get(`/categories/getCategoryById/${id}`);
export const updateCategoryApi = (id, formData) =>
  axiosInstance.put(`/categories/updateCategory/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const deleteCategoryApi = (id) => axiosInstance.delete(`/categories/deleteCategory/${id}`);
export const updateCategoryStatusApi = (id, isActive) =>
  axiosInstance.put(`/categories/updateCategoryStatus/${id}`, { isActive });
