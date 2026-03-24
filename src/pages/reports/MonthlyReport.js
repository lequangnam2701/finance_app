import React, { useEffect, useState } from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";
import { getMonthlyReport } from "../../services/reportService";
import ReportNavbar from "./ReportNavbar";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

function MonthlyReport() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    loadReport();
  }, []);

  const loadReport = async () => {
    try {
      const data = await getMonthlyReport();
      setReport(data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!report) return <div>Loading...</div>;

  const chartData = {
    labels: ["Thu", "Chi"],
    datasets: [
      {
        label: "Báo cáo tháng",
        data: [report.income, report.expense, report.profit],
        backgroundColor: ["#4CAF50", "#F44336", "#2196F3"],
      },
    ],
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2 className="text-xl font-bold mb-4">Dashboard báo cáo tháng</h2>

      <ReportNavbar />

      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="bg-green-100 p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold">Tổng thu</h3>
          <p className="text-2xl font-bold text-green-700">
            {report.income} VNĐ
          </p>
        </div>

        <div className="bg-red-100 p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold">Tổng chi</h3>
          <p className="text-2xl font-bold text-red-700">
            {report.expense} VNĐ
          </p>
        </div>
      </div>

      <div style={{ width: "600px" }}>
        <Bar data={chartData} />
      </div>
    </div>
  );
}

export default MonthlyReport;
