import apiClient from "./apiClient";

export const getProducts = () => {
  return apiClient.get("/products");
};

export const getProductById = (id) => {
  return apiClient.get(`/products/${id}`);
};