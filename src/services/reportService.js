import axios from "axios";

const API_URL = "http://localhost:8080/api/reports";

export const getDailyReport = async () => {

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  const today = new Date();

  const response = await axios.get(`${API_URL}/day`, {
    params: {
      userId: userId,
      day: today.getDate(),
      month: today.getMonth() + 1,
      year: today.getFullYear()
    },
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

export const getMonthlyReport = async () => {

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  const today = new Date();

  const response = await axios.get(`${API_URL}/month`, {
    params: {
      userId: userId,
      month: today.getMonth() + 1,
      year: today.getFullYear()
    },
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

export const getYearlyReport = async () => {

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  const today = new Date();

  const response = await axios.get(`${API_URL}/year`, {
    params: {
      userId: userId,
      year: today.getFullYear()
    },
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};