import React, { useState } from "react";
import { filterByMonth } from "../../services/transactionService";

function FilterByMonth() {
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [transactions, setTransactions] = useState([]);

  const handleFilter = async () => {
    try {
      const data = await filterByMonth(month, year);
      setTransactions(data);
    } catch (error) {
      console.error(error);
      alert("Lỗi filter tháng");
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="font-bold text-lg">📅 Filter theo tháng</h3>

      <input
        type="number"
        placeholder="Month (1-12)"
        value={month}
        onChange={(e) => setMonth(e.target.value)}
        className="w-full border px-3 py-2 rounded"
      />

      <input
        type="number"
        placeholder="Year"
        value={year}
        onChange={(e) => setYear(e.target.value)}
        className="w-full border px-3 py-2 rounded"
      />

      <button
        onClick={handleFilter}
        className="w-full bg-blue-500 text-white py-2 rounded"
      >
        Filter
      </button>

      {/* Result */}
      <table className="w-full border mt-4">
        <thead>
          <tr>
            <th>ID</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id} className="text-center border-t">
              <td>{t.id}</td>
              <td>{t.type}</td>
              <td>{t.amount?.toLocaleString()} VND</td>
              <td>{t.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FilterByMonth;