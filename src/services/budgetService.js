import axios from "axios";

const API_URL = "http://localhost:8080/api/budgets";

export const getCurrentBudget = async () => {
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  return axios.get(`${API_URL}/current?userId=${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const setBudget = async (amount) => {
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  return axios.post(
    `${API_URL}?userId=${userId}&amount=${amount}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
};


