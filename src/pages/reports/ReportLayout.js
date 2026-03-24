import { Outlet } from "react-router-dom";

function ReportLayout() {
  return (
    <div className="">
      <h1 className="text-2xl font-bold mb-4">Trang báo cáo</h1>

      {/* <ReportNavbar /> */}

      <Outlet />
    </div>
  );
}

export default ReportLayout;
