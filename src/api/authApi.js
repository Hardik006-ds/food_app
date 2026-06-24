import apiClient from "./apiClient";

export const loginUser = (username, password) => {
  return apiClient.post("/auth/login", {
    username,
    password,
  });
};