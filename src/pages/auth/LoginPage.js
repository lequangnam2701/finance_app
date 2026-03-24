import { useState } from "react";
import { login } from "../../services/authService";
import { useNavigate, Link } from "react-router-dom";
import {
  FaUser,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaChartLine,
  FaShieldAlt,
} from "react-icons/fa";
import Swal from "sweetalert2";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await login({ username, password });

      const storage = remember ? localStorage : sessionStorage;

      storage.setItem("token", res.token);
      storage.setItem("userId", res.userId);
      storage.setItem("username", res.username); 

      await Swal.fire({
        icon: "success",
        title: "Chào mừng trở lại!",
        text: "Hệ thống tài chính đã sẵn sàng.",
        timer: 1500,
        showConfirmButton: false,
        background: "#ffffff",
      });

      navigate("/");
    } catch (err) {
      console.log("Error:", err);
      console.log("Message:", err.message);
      console.log("Response:", err.response);

      Swal.fire({
        icon: "error",
        title: "Đăng nhập thất bại",
        text: "Tên đăng nhập hoặc mật khẩu không đúng.",
        confirmButtonColor: "#10b981",
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex h-screen w-screen min-h-screen bg-slate-50 font-sans">
     
      <div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center p-12"
        style={{ backgroundColor: "#0f172a" }}
      >
        
        <div
          className="absolute rounded-full"
          style={{
            top: "-10%",
            left: "-10%",
            width: "24rem",
            height: "24rem",
            backgroundColor: "#10b981",
            filter: "blur(120px)",
            opacity: 0.3,
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            bottom: "-10%",
            right: "-10%",
            width: "24rem",
            height: "24rem",
            backgroundColor: "#2563eb",
            filter: "blur(120px)",
            opacity: 0.3,
          }}
        />

       
        <div
          className="relative z-10 flex flex-col w-full max-w-md"
          style={{ color: "white" }}
        >
          <div className="flex items-center gap-3 mb-8">
            <div
              className="p-3 rounded-xl"
              style={{ backgroundColor: "#10b981" }}
            >
              <FaChartLine className="text-2xl text-white" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">FinanceFlow</h1>
          </div>

          <h2 className="text-4xl font-extrabold mb-4 leading-tight">
            Quản lý dòng tiền{" "}
            <span style={{ color: "#34d399" }}>thông minh</span> hơn.
          </h2>

          <p className="text-lg mb-8" style={{ color: "#94a3b8" }}>
            Theo dõi chi tiêu, lập kế hoạch ngân sách và tối ưu hóa tài chính cá
            nhân chỉ trong một nền tảng duy nhất.
          </p>

          <div
            className="flex items-center gap-4 p-4 rounded-xl"
            style={{
              backgroundColor: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <FaShieldAlt style={{ color: "#34d399", fontSize: "1.25rem" }} />
            <p className="text-sm" style={{ color: "#cbd5e1" }}>
              Bảo mật dữ liệu theo tiêu chuẩn ngân hàng.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 bg-gray-300">
        <div className="w-full max-w-md">
          <div className="bg-white p-10 rounded-[2rem] shadow-2xl shadow-slate-200 border border-slate-100">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">
                Đăng nhập
              </h2>
              <p className="text-slate-500 italic">
                Chào mừng bạn quay trở lại!
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2 ml-1">
                  Tên đăng nhập
                </label>
                <div className="relative group">
                  <FaUser className="absolute top-1/2 -translate-y-1/2 left-4 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
                  <input
                    type="text"
                    placeholder="example@finance.com"
                    className="w-full p-4 pl-12 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2 ml-1">
                  Mật khẩu
                </label>
                <div className="relative group">
                  <FaLock className="absolute top-1/2 -translate-y-1/2 left-4 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="w-full p-4 pl-12 pr-12 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all outline-none"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="absolute top-1/2 -translate-y-1/2 right-4 text-slate-400 hover:text-slate-600 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <FaEyeSlash size={18} />
                    ) : (
                      <FaEye size={18} />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                    checked={remember}
                    onChange={() => setRemember(!remember)}
                  />
                  <span className="text-slate-600 group-hover:text-slate-900 transition-colors">
                    Ghi nhớ tôi
                  </span>
                </label>
                <button
                  type="button"
                  className="text-emerald-600 font-medium hover:text-emerald-700 transition-colors"
                >
                  Quên mật khẩu?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white p-4 rounded-2xl font-bold hover:bg-indigo-700 active:scale-[0.98] transition-all flex justify-center items-center shadow-lg shadow-indigo-200"
              >
                {loading ? (
                  <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  "Tiếp Tục"
                )}
              </button>
            </form>

            <div className="mt-8 text-center text-sm text-slate-500">
              Bạn chưa có tài khoản?{" "}
              <Link
                to="/register"
                className="text-emerald-600 font-bold hover:underline decoration-2 underline-offset-4"
              >
                Đăng ký ngay
              </Link>
            </div>
          </div>

          <p className="mt-8 text-center text-slate-400 text-xs">
            © 2026 FinanceFlow Inc. Bảo mật tuyệt đối.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
