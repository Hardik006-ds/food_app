import apiClient from "./apiClient";

export const getOrders = () => {
  return apiClient.get("/orders");
};