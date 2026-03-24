import axios from "axios";

const BASE_URL = "http://localhost:8080/api/auth";

export const register = async (data) => {
  const response = await axios.post(`${BASE_URL}/register`, data);
  return response.data;
};

export const login = async (data) => {
  const response = await axios.post(`${BASE_URL}/login`, data);
  const result = response.data;

  // lưu token hoặc user
  localStorage.setItem("token", result.token);
  localStorage.setItem("userId", result.userId);
  localStorage.setItem("username", result.username);
  return result;
};
