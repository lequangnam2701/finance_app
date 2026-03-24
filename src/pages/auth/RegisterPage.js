import { useState } from "react";
import { register } from "../../services/authService";
import { useNavigate, Link } from "react-router-dom";
import { FaUser, FaLock, FaChartPie, FaCheckCircle } from "react-icons/fa";
import Swal from "sweetalert2";

function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await register({ username, password });

      await Swal.fire({
        icon: "success",
        title: "Đăng ký thành công!",
        text: "Tài khoản của bạn đã sẵn sàng hoạt động.",
        confirmButtonColor: "#4f46e5",
      });

      navigate("/login");
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Đăng ký thất bại",
        text: "Có lỗi xảy ra, vui lòng thử lại sau!",
        confirmButtonColor: "#ef4444",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans overflow-hidden">
     
      <div className="hidden lg:flex lg:w-1/2 bg-indigo-900 relative overflow-hidden items-center justify-center p-12">
      
        <div className="absolute top-0 right-0 w-full h-full opacity-40">
          <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-purple-500 rounded-full blur-[130px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-indigo-400 rounded-full blur-[110px]"></div>
        </div>

        <div className="relative z-10 max-w-md text-white">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-white/10 backdrop-blur-md p-3 rounded-xl border border-white/20">
              <FaChartPie className="text-2xl text-indigo-300" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">FinanceFlow</h1>
          </div>
          <h2 className="text-4xl font-extrabold mb-6 leading-tight">
            Bắt đầu hành trình <br />
            <span className="text-indigo-300">Tự do tài chính.</span>
          </h2>

          <ul className="space-y-5 text-indigo-100">
            <li className="flex items-center gap-3">
              <FaCheckCircle className="text-indigo-400" />
              <span>Thiết lập ngân sách hàng tháng dễ dàng</span>
            </li>
            <li className="flex items-center gap-3">
              <FaCheckCircle className="text-indigo-400" />
              <span>Báo cáo chi tiêu trực quan, chi tiết</span>
            </li>
            <li className="flex items-center gap-3">
              <FaCheckCircle className="text-indigo-400" />
              <span>Đồng bộ dữ liệu an toàn tuyệt đối</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 bg-gray-300">
        <div className="w-full max-w-md">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-indigo-100 border border-slate-100">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">
                Tạo tài khoản
              </h2>
              <p className="text-slate-500 italic">
                Đăng ký để quản lý tiền của bạn tốt hơn
              </p>
            </div>

            <form onSubmit={handleRegister} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">
                  Tên đăng nhập
                </label>
                <div className="relative group">
                  <FaUser className="absolute top-1/2 -translate-y-1/2 left-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                  <input
                    type="text"
                    placeholder="Chọn tên đăng nhập"
                    className="w-full p-4 pl-12 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">
                  Mật khẩu
                </label>
                <div className="relative group">
                  <FaLock className="absolute top-1/2 -translate-y-1/2 left-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full p-4 pl-12 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="px-1 text-xs text-slate-500">
                Bằng cách đăng ký, bạn đồng ý với{" "}
                <span className="text-indigo-600 cursor-pointer">
                  Điều khoản dịch vụ
                </span>{" "}
                và{" "}
                <span className="text-indigo-600 cursor-pointer">
                  Chính sách bảo mật
                </span>{" "}
                của chúng tôi.
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white p-4 rounded-2xl font-bold hover:bg-indigo-700 active:scale-[0.98] transition-all flex justify-center items-center shadow-lg shadow-indigo-200"
              >
                {loading ? (
                  <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  "Đăng ký ngay"
                )}
              </button>
            </form>

            <div className="mt-8 text-center text-sm text-slate-500">
              Bạn đã có tài khoản rồi?{" "}
              <Link
                to="/login"
                className="text-indigo-600 font-bold hover:underline decoration-2 underline-offset-4"
              >
                Đăng nhập
              </Link>
            </div>
          </div>

          <p className="mt-8 text-center text-slate-400 text-xs">
            © 2026 FinanceFlow Inc. An toàn & Bảo mật.
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
