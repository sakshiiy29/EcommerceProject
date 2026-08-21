import axiosInstance from "./axiosInstance";

export const createBrandApi = (formData) =>
  axiosInstance.post("/brands/createBrand", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const getAllBrandsApi = () => axiosInstance.get("/brands/getAllBrands");
export const getActiveBrandsApi = () => axiosInstance.get("/brands/getActiveBrands");
export const getBrandByIdApi = (id) => axiosInstance.get(`/brands/getBrandById/${id}`);
export const updateBrandApi = (id, formData) =>
  axiosInstance.put(`/brands/updateBrand/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const deleteBrandApi = (id) => axiosInstance.delete(`/brands/deleteBrand/${id}`);
export const updateBrandStatusApi = (id, isActive) =>
  axiosInstance.put(`/brands/updateBrandStatus/${id}`, { isActive });
