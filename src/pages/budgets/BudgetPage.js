import React, { useState, useEffect } from "react";
import { getCurrentBudget, setBudget } from "../../services/budgetService";

const BudgetPage = () => {
  const [amount, setAmountValue] = useState("");
  const [currentBudget, setCurrentBudget] = useState(null);

  const fetchBudget = async () => {
    try {
      const res = await getCurrentBudget();
      setCurrentBudget(res.data);
    } catch (error) {
      console.error("Lỗi lấy ngân sách:", error);
    }
  };

  const handleSetBudget = async () => {
    try {
      await setBudget(amount);
      alert("Đặt ngân sách thành công!");
      fetchBudget();
      setAmountValue("");
    } catch (error) {
      console.error("Lỗi đặt ngân sách:", error);
    }
  };

  useEffect(() => {
    fetchBudget();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Quản lý ngân sách
        </h2>

        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Nhập ngân sách"
            value={amount}
            onChange={(e) => setAmountValue(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={handleSetBudget}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
          >
            Đặt
          </button>
        </div>

        <div className="mt-6 text-center">
          <h3 className="text-lg font-semibold text-gray-700">
            Ngân sách hiện tại
          </h3>

          {currentBudget ? (
            <p className="text-2xl font-bold text-green-600 mt-2">
              <span>{currentBudget.toLocaleString()} VND</span>
            </p>
          ) : (
            <p className="text-gray-500 mt-2">Chưa có ngân sách</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default BudgetPage;
