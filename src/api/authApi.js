import axiosInstance from "./axiosConfig";

export const registerUser = (userData) => {
  return axiosInstance.post("/auth/register", userData);
};

export const loginUser = (loginData) => {
  return axiosInstance.post("/auth/login", loginData);
};