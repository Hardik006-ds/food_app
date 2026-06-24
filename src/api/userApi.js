import apiClient from "./apiClient";

export const getUsers = () => {
  return apiClient.get("/users");
};

export const getUserById = (id) => {
  return apiClient.get(`/users/${id}`);
};
