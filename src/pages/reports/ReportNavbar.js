import { NavLink } from "react-router-dom";

function ReportNavbar() {
  return (
    <div className="flex gap-4 mb-6 border-b pb-3">

      <NavLink
        to="/report/day"
        className={({ isActive }) =>
          `px-4 py-2 rounded ${isActive ? "bg-blue-500 text-white" : "bg-gray-200"}`
        }
      >
        Báo cáo ngày
      </NavLink>

      <NavLink
        to="/report/month"
        className={({ isActive }) =>
          `px-4 py-2 rounded ${isActive ? "bg-blue-500 text-white" : "bg-gray-200"}`
        }
      >
        Báo cáo tháng
      </NavLink>

      <NavLink
        to="/report/year"
        className={({ isActive }) =>
          `px-4 py-2 rounded ${isActive ? "bg-blue-500 text-white" : "bg-gray-200"}`
        }
      >
        Báo cáo năm
      </NavLink>

    </div>
  );
}

export default ReportNavbar;