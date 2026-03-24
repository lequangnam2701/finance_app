import React, { useCallback, useState } from "react";
import { TrendingUp, Wallet } from "lucide-react";
import analyticsService from "../../services/analyticsService";

function ExpensePrediction() {
  const [avgDaily, setAvgDaily] = useState(0);
  const [predicted, setPredicted] = useState(0);
  const [budget, setBudget] = useState(0);

  const userId = localStorage.getItem("userId");

  const loadData = useCallback(async () => {
    try {
      const prediction = await analyticsService.predictExpense(userId);

      const avgDaily = Number(prediction.avgDailyExpense.replace(/,/g, ""));
      const predicted = Number(prediction.predictedExpense.replace(/,/g, ""));

      setAvgDaily(avgDaily);
      setPredicted(predicted);

      const budgetData = await analyticsService.getCurrentBudget(userId);
      setBudget(Number(budgetData));
    } catch (err) {
      console.error(err);
    }
  }, [userId]);
  
  React.useEffect(() => {
    loadData();
  }, [loadData]);


  const percent = budget ? Math.min((predicted / budget) * 100, 100) : 0;

  return (
    <div className="flex justify-center items-start min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-5xl">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="text-blue-500" />
          <h2 className="text-2xl font-bold">Dự đoán chi tiêu hàng tháng</h2>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-xl">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Wallet size={16} />
              Trung bình hàng ngày
            </div>
            <p className="text-xl font-semibold text-blue-600">
              {avgDaily.toLocaleString()}₫
            </p>
          </div>

          <div className="bg-green-50 p-4 rounded-xl">
            <p className="text-sm text-gray-600">Dự đoán hàng tháng</p>
            <p className="text-xl font-semibold text-green-600">
              {predicted.toLocaleString()}₫
            </p>
          </div>
        </div>

        <div className="mb-4 text-sm text-gray-600">
          Ngân sách: <strong>{budget.toLocaleString()}₫</strong>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Sử dụng ngân sách</span>
            <span>{percent.toFixed(0)}%</span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all duration-700 ${
                percent > 90
                  ? "bg-red-500"
                  : percent > 70
                    ? "bg-yellow-500"
                    : "bg-blue-500"
              }`}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExpensePrediction;
