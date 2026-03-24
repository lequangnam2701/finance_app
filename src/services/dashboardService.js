import axios from "axios";

const API_URL = "http://localhost:8080/api/dashboard";

export const getLast7Days = async () => {

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  const response = await axios.get(`${API_URL}/last7days`, {
    params: {
      userId: userId
    },
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

export const getYearChart = async () => {

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  const year = new Date().getFullYear();

  const response = await axios.get(`${API_URL}/year-chart`, {
    params: {
      userId: userId,
      year: year
    },
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

export const getTopCategory = async () => {

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  const response = await axios.get(
    "http://localhost:8080/api/dashboard/top-category",
    {
      params:{ userId },
      headers:{
        Authorization:`Bearer ${token}`
      }
    }
  );

  return response.data;
};