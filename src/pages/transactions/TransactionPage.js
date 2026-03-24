import React, { useEffect, useState } from "react";
import {
  createTransaction,
  getCategories,
} from "../../services/transactionService";
import Swal from "sweetalert2";
import TransactionList from "./TransactionList";
import FilterByMonth from "./FilterByMonth";
import FilterByDateRange from "./FilterByDateRange";

function TransactionPage() {
  const [categories, setCategories] = useState([]);
  const [activeTab, setActiveTab] = useState("create");

  const [form, setForm] = useState({
    amount: "",
    description: "",
    note: "",
    categoryId: "",
    date: "",
    type: "EXPENSE",
  });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const data = await getCategories();
    setCategories(data);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const formatCurrency = (value) => {
    if (!value) return "";
    return Number(value).toLocaleString("vi-VN") + " VND";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const transaction = {
      ...form,
      amount: Number(form.amount),
      categoryId: Number(form.categoryId),
    };

    try {
      await createTransaction(transaction);

      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Transaction created",
        showConfirmButton: false,
        timer: 2000,
      });

      setForm({
        amount: "",
        description: "",
        note: "",
        categoryId: "",
        date: "",
        type: "EXPENSE",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Cannot create transaction",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-10">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-4xl">
        <div className="flex justify-between mb-6 border-b pb-2 text-sm">
          <button
            onClick={() => setActiveTab("create")}
            className={activeTab === "create" ? "text-blue-600 font-bold" : ""}
          >
            ➕ Thêm
          </button>

          <button
            onClick={() => setActiveTab("list")}
            className={activeTab === "list" ? "text-blue-600 font-bold" : ""}
          >
            📄 Danh sách
          </button>

          <button
            onClick={() => setActiveTab("month")}
            className={activeTab === "month" ? "text-blue-600 font-bold" : ""}
          >
            📅 Tháng
          </button>

          <button
            onClick={() => setActiveTab("range")}
            className={activeTab === "range" ? "text-blue-600 font-bold" : ""}
          >
            📆 Khoảng ngày
          </button>
        </div>

        {activeTab === "create" && (
          <>
            <h2 className="text-2xl font-bold text-center mb-6">
              Add Transaction
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm text-gray-600">Type</label>
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-3 py-2 mt-1"
                >
                  <option value="EXPENSE">💸 Chi phí</option>
                  <option value="INCOME">💰 Thu nhập</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-600">Amount</label>
                <input
                  name="amount"
                  type="number"
                  placeholder="Enter amount"
                  value={form.amount}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-3 py-2 mt-1"
                />

                {form.amount && (
                  <p className="text-green-600 text-sm mt-1">
                    {formatCurrency(form.amount)}
                  </p>
                )}
              </div>

              <input
                name="description"
                type="text"
                placeholder="Description"
                value={form.description}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
              />

              <input
                name="note"
                type="text"
                placeholder="Note"
                value={form.note}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
              />

              <input
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
              />

              <select
                name="categoryId"
                value={form.categoryId}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Create Transaction
              </button>
            </form>
          </>
        )}
        {activeTab === "list" && <TransactionList />}

        {activeTab === "month" && <FilterByMonth />}

        {activeTab === "range" && <FilterByDateRange />}
      </div>
    </div>
  );
}

export default TransactionPage;
