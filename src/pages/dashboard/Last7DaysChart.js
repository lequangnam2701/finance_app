import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { getLast7Days } from "../../services/dashboardService";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function Last7DaysChart() {
  const [chartData, setChartData] = useState({
    labels: [],
    income: [],
    expense: [],
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await getLast7Days();

    const map = {};

    data.forEach((item) => {
      if (!map[item.date]) {
        map[item.date] = { income: 0, expense: 0 };
      }

      if (item.type === "INCOME") {
        map[item.date].income += item.total;
      }

      if (item.type === "EXPENSE") {
        map[item.date].expense += item.total;
      }
    });

    const labels = Object.keys(map);

    const income = labels.map((d) => map[d].income);
    const expense = labels.map((d) => map[d].expense);

    setChartData({
      labels,
      income,
      expense,
    });
  };

  const data = {
    labels: chartData.labels,
    datasets: [
      {
        label: "Thu",
        data: chartData.income,
        backgroundColor: "#22c55e",
      },
      {
        label: "Chi",
        data: chartData.expense,
        backgroundColor: "#ef4444",
      },
    ],
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="font-semibold mb-4">7 ngày gần nhất</h3>

      <Bar data={data} />
    </div>
  );
}

export default Last7DaysChart;
