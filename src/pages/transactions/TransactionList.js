import React, { useCallback, useEffect, useState } from "react";
import {
  deleteTransaction,
  getTransactions,
  updateTransaction,
} from "../../services/transactionService";
import Swal from "sweetalert2";

function TransactionList() {
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(0);
  const [size] = useState(5);
  const [totalPages, setTotalPages] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      const data = await getTransactions(page, size);
      setTransactions(data.content);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.error(error);
    }
  }, [page, size]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Bạn chắc chắn?",
      text: "Không thể hoàn tác!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Xóa",
    });

    if (!confirm.isConfirmed) return;

    try {
      await deleteTransaction(id);

      Swal.fire("Đã xóa!", "", "success");

      fetchData();
    } catch (error) {
      Swal.fire("Lỗi", "Không thể xóa", "error");
    }
  };

  const handleUpdate = async () => {
    try {
      await updateTransaction(editing.id, {
        ...editing,
        amount: Number(editing.amount),
      });

      Swal.fire("Cập nhật thành công!", "", "success");

      closeModal();
      fetchData(); 
    } catch (error) {
      Swal.fire("Lỗi", "Không thể update", "error");
    }
  };

  const handleEdit = (transaction) => {
    setEditing({ ...transaction });
    setIsOpen(true);
  };
  const closeModal = () => {
    setIsOpen(false);
    setEditing(null);
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Danh sách giao dịch</h2>
      <table className="w-full border rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">ID</th>
            <th className="p-3">Loại</th>
            <th className="p-3">Số tiền</th>
            <th className="p-3">Mô tả</th>
            <th className="p-3">Ngày</th>
            <th className="p-3">Hành động</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((t) => (
            <tr key={t.id} className="text-center border-t hover:bg-gray-50">
              <td className="p-2">{t.id}</td>

              <td className="p-2">
                <span
                  className={`px-2 py-1 rounded-full text-sm font-semibold ${
                    t.type === "EXPENSE"
                      ? "bg-red-100 text-red-500"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  {t.type === "EXPENSE" ? "💸 Chi phí" : "💰 Thu nhập"}
                </span>
              </td>

              <td className="p-2 font-semibold">
                {t.amount?.toLocaleString()} VND
              </td>
              <td className="p-2">{t.description}</td>
              <td className="p-2">{t.date}</td>
              <td className="p-2 space-x-2">
                <button
                  onClick={() => handleEdit(t)}
                  className="px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                >
                  ✏️
                </button>

                <button
                  onClick={() => handleDelete(t.id)}
                  className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      
      <div className="flex justify-center mt-4 gap-2">
        <button
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 bg-gray-200"
        >
          Prev
        </button>

        <span>
          Page {page + 1} / {totalPages}
        </span>

        <button
          disabled={page + 1 >= totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 bg-gray-200"
        >
          Next
        </button>
      </div>

      {isOpen && editing && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-xl w-[400px] shadow-lg">
            <h2 className="text-xl font-bold mb-4">✏️ Edit Transaction</h2>

         
            <input
              type="number"
              value={editing.amount}
              onChange={(e) =>
                setEditing({ ...editing, amount: e.target.value })
              }
              className="w-full border px-3 py-2 mb-3 rounded"
              placeholder="Amount"
            />
            <p className="text-sm text-green-600">
              {Number(editing.amount || 0).toLocaleString("vi-VN", {
                style: "currency",
                currency: "VND",
              })}
            </p>
          
            <input
              type="text"
              value={editing.description}
              onChange={(e) =>
                setEditing({ ...editing, description: e.target.value })
              }
              className="w-full border px-3 py-2 mb-3 rounded"
              placeholder="Description"
            />

            <input
              type="date"
              value={editing.date}
              onChange={(e) => setEditing({ ...editing, date: e.target.value })}
              className="w-full border px-3 py-2 mb-3 rounded"
            />

            <select
              value={editing.type}
              onChange={(e) => setEditing({ ...editing, type: e.target.value })}
              className="w-full border px-3 py-2 mb-4 rounded"
            >
              <option value="EXPENSE">💸 Chi phí</option>
              <option value="INCOME">💰 Thu nhập</option>
            </select>

            <div className="flex justify-end gap-2">
              <button
                onClick={closeModal}
                className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
              >
                Hủy
              </button>

              <button
                onClick={handleUpdate}
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Lưu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TransactionList;
