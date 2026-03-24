import axios from "axios";

const API_URL = "http://localhost:8080/api";

const analyticsService = {

  predictExpense: async (userId) => {
    const token = localStorage.getItem("token");

    const res = await axios.get(`${API_URL}/analytics/predict-expense`, {
      params: { userId },
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    return res.data;
  },

  getCurrentBudget: async (userId) => {
    const token = localStorage.getItem("token");

    const res = await axios.get(`${API_URL}/budgets/current`, {
      params: { userId },
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    return res.data;
  }

};

export default analyticsService;