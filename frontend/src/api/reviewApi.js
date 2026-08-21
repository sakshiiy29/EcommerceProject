import axiosInstance from "./axiosInstance";

export const addReviewApi = (productId, data) =>
  axiosInstance.post(`/reviews/addReview/${productId}`, data);
export const getReviewsApi = (productId) => axiosInstance.get(`/reviews/getReviews/${productId}`);
export const updateReviewApi = (productId, reviewId, data) =>
  axiosInstance.put(`/reviews/updateReview/${productId}/${reviewId}`, data);
export const deleteReviewApi = (productId, reviewId) =>
  axiosInstance.delete(`/reviews/deleteReview/${productId}/${reviewId}`);
