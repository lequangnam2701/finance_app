import { NavLink, useNavigate } from "react-router-dom";
import {
  FaThLarge,
  FaExchangeAlt,
  FaWallet,
  FaChartPie,
  FaCog,
  FaSignOutAlt,
  FaChevronRight,
  FaChartLine,
} from "react-icons/fa";
import { useEffect, useState } from "react";

const menuItems = [
  { icon: FaThLarge, label: "Tổng quan", path: "/" },
  { icon: FaExchangeAlt, label: "Giao dịch", path: "/TransactionPage" },
  { icon: FaWallet, label: "Ví của tôi", path: "/BudgetPage" },
  { icon: FaChartPie, label: "Báo cáo", path: "/report/day" },
  { icon: FaCog, label: "Cài đặt", path: "/settings" },
  { icon: FaChartLine, label: "Dự đoán", path: "/ExpensePrediction" },
];

function Sidebar() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("username");
    if (user) {
      setUsername(user);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("username");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("userId");

    navigate("/login", { replace: true });
  };

  return (
    <aside className="w-72 bg-white min-h-screen p-6 flex flex-col sticky top-0 border-r border-slate-100 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
      <div className="flex items-center gap-3 mb-12 px-2">
        <div className="bg-gradient-to-br from-emerald-400 to-teal-600 p-2.5 rounded-xl shadow-lg shadow-emerald-500/30">
          <FaChartPie className="text-black text-xl" />
        </div>
        <div className="flex flex-col">
          <span className="text-slate-800 text-xl font-bold tracking-tight leading-none">
            Finance<span className="text-emerald-500">Flow</span>
          </span>
          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest mt-1">
            Management v2.0
          </span>
        </div>
      </div>

      <nav className="flex-1 space-y-1.5">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `group relative flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive
                  ? "bg-emerald-50 text-emerald-600"
                  : "text-slate-500 hover:bg-slate-50 hover:text-emerald-500"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="flex items-center gap-3.5">
                  <item.icon
                    size={18}
                    className={`transition-transform duration-300 group-hover:scale-110 ${
                      isActive
                        ? "text-emerald-500"
                        : "text-slate-400 group-hover:text-emerald-500"
                    }`}
                  />
                  <span className="font-semibold text-sm tracking-wide">
                    {item.label}
                  </span>
                </div>

                {isActive && (
                  <div className="absolute left-0 w-1 h-6 bg-emerald-500 rounded-r-full shadow-[2px_0_8px_rgba(16,185,129,0.4)]" />
                )}

                <FaChevronRight
                  size={10}
                  className={`transition-all transform ${
                    isActive
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                  }`}
                />
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-100">
        <div className="mb-4 px-4 py-3 bg-slate-50 rounded-2xl flex items-center gap-3 border border-slate-100">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-500 flex items-center justify-center font-bold text-black shadow-sm">
            {username ? username.charAt(0).toUpperCase() : "U"}
          </div>

          <div className="flex flex-col overflow-hidden">
            <span className="text-xl font-bold text-slate-800 truncate">
              {username}
            </span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all duration-300 w-full group font-semibold text-sm"
        >
          <FaSignOutAlt className="group-hover:rotate-12 transition-transform" />
          <span>Đăng xuất</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
