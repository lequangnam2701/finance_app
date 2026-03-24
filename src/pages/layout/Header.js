import { FaSearch, FaBell, FaPlus, FaChevronDown } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Header() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("username");
    if (user) {
      setUsername(user);
    }
  }, []);

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-20">
      <div className="relative w-80 group">
        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
        <input
          type="text"
          placeholder="Tìm kiếm giao dịch..."
          className="w-full bg-slate-100 border-none rounded-2xl py-2.5 pl-11 pr-4 focus:ring-2 focus:ring-emerald-500/20 transition-all outline-none text-sm"
        />
      </div>

      <div className="flex items-center gap-5">
        <button
          onClick={() => navigate("/TransactionPage")}
          className="flex items-center gap-2 bg-black hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl transition-all shadow-md shadow-slate-200 text-sm font-bold active:scale-95"
        >
          <FaPlus size={12} />
          <span>Thêm giao dịch</span>
        </button>

        <div className="p-2.5 bg-slate-100 rounded-xl text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 cursor-pointer transition-all relative">
          <FaBell size={18} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </div>

        <div className="flex items-center gap-3 pl-5 border-l border-slate-200 cursor-pointer group">
          <div className="text-right">
            <p className="text-sm font-bold text-slate-800 leading-tight group-hover:text-emerald-600 transition-colors">
              {username}
            </p>
          
          </div>

          <div className="relative">
            <div className="w-10 h-10 bg-slate-200 rounded-xl overflow-hidden border-2 border-white shadow-sm ring-1 ring-slate-100 font-bold flex items-center justify-center text-slate-600">
              {username ? username.charAt(0).toUpperCase() : "U"}
            </div>

            <div className="absolute -bottom-1 -right-1 bg-emerald-500 w-3.5 h-3.5 rounded-full border-2 border-white"></div>
          </div>

          <FaChevronDown
            size={10}
            className="text-slate-400 group-hover:text-slate-600 transition-colors"
          />
        </div>
      </div>
    </header>
  );
}

export default Header;
