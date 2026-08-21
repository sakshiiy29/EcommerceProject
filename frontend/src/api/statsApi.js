import axiosInstance from "./axiosInstance";

export const getAdminStatsApi = () => axiosInstance.get("/stats/admin");
export const getVendorStatsApi = () => axiosInstance.get("/stats/vendor");
