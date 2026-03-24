import React, { useState } from "react";
import { filterByDateRange } from "../../services/transactionService";

function FilterByDateRange() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [transactions, setTransactions] = useState([]);

  const handleFilter = async () => {
    try {
      const data = await filterByDateRange(start, end);
      setTransactions(data);
    } catch (error) {
      console.error(error);
      alert("Lỗi filter khoảng ngày");
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="font-bold text-lg">📆 Filter theo khoảng ngày</h3>

      <input
        type="date"
        value={start}
        onChange={(e) => setStart(e.target.value)}
        className="w-full border px-3 py-2 rounded"
      />

      <input
        type="date"
        value={end}
        onChange={(e) => setEnd(e.target.value)}
        className="w-full border px-3 py-2 rounded"
      />

      <button
        onClick={handleFilter}
        className="w-full bg-blue-500 text-white py-2 rounded"
      >
        Filter
      </button>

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

export default FilterByDateRange;