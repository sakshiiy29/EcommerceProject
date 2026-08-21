import axiosInstance from "./axiosInstance";

export const getAllUsersApi = () => axiosInstance.get("/users/getAllUsers");
export const getUserByIdApi = (id) => axiosInstance.get(`/users/getUserById/${id}`);
export const updateProfileApi = (data) => axiosInstance.put("/users/updateProfile", data);
export const uploadProfileImageApi = (formData) =>
  axiosInstance.put("/users/uploadProfileImage", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const updateUserRoleApi = (id, role) =>
  axiosInstance.put(`/users/updateRole/${id}`, { role });
export const updateUserStatusApi = (id, isActive) =>
  axiosInstance.put(`/users/updateStatus/${id}`, { isActive });
export const deleteUserApi = (id) => axiosInstance.delete(`/users/deleteUser/${id}`);
