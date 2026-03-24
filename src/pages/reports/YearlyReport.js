import React, { useEffect, useState } from "react";
import ReportNavbar from "../reports/ReportNavbar";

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
import { getYearlyReport } from "../../services/reportService";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

function YearlyReport() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    loadReport();
  }, []);

  const loadReport = async () => {
    try {
      const data = await getYearlyReport();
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
        label: "Báo cáo năm",
        data: [report.income, report.expense],
        backgroundColor: ["#22c55e", "#ef4444"],
      },
    ],
  };

  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-4">Dashboard Báo cáo năm</h2>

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

      <div className="bg-white p-6 rounded-xl shadow w-[700px]">
        <Bar data={chartData} />
      </div>
    </div>
  );
}

export default YearlyReport;
