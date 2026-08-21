import axiosInstance from "./axiosInstance";

export const registerApi = (data) => axiosInstance.post("/auth/register", data);
export const loginApi = (data) => axiosInstance.post("/auth/login", data);
export const getUserInfoApi = () => axiosInstance.get("/auth/getUserInfo");
export const changePasswordApi = (data) => axiosInstance.put("/auth/changePassword", data);
export const forgotPasswordApi = (data) => axiosInstance.post("/auth/forgotPassword", data);
export const resetPasswordApi = (data) => axiosInstance.post("/auth/resetPassword", data);
