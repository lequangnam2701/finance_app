import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
    Filler,
} from "chart.js";

import { getYearChart } from "../../services/dashboardService";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
    Filler,
);

function YearChart() {
  const [dataChart, setDataChart] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await getYearChart();
    setDataChart(data);
  };

  const labels = dataChart.map((i) => "T" + i.month);
  const income = dataChart.map((i) => i.income);
  const expense = dataChart.map((i) => i.expense);

  const data = {
    labels,
    datasets: [
      {
        label: "Thu",
        data: income,
        borderColor: "#22c55e",
        backgroundColor: "rgba(34,197,94,0.15)",
        fill: true,
        tension: 0.4,
      },
      {
        label: "Chi",
        data: expense,
        borderColor: "#ef4444",
        backgroundColor: "rgba(239,68,68,0.15)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h3 className="font-semibold mb-4">Thống kê 12 tháng</h3>

      <Line data={data} />
    </div>
  );
}

export default YearChart;
