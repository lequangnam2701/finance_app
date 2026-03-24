import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import MainLayout from "../pages/layout/MainLayout";
import BudgetPage from "../pages/budgets/BudgetPage";
import TransactionPage from "../pages/transactions/TransactionPage";
import DailyReport from "../pages/reports/DailyReport";
import MonthlyReport from "../pages/reports/MonthlyReport";
import YearlyReport from "../pages/reports/YearlyReport";
import ReportLayout from "../pages/reports/ReportLayout";
import ExpensePrediction from "../pages/analytics/ExpensePrediction";
import TransactionList from "../pages/transactions/TransactionList";
import FilterByDateRange from "../pages/transactions/FilterByDateRange";
import FilterByMonth from "../pages/transactions/FilterByMonth";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="/BudgetPage" element={<BudgetPage />} />
          <Route path="/TransactionPage" element={<TransactionPage />} />
          <Route path="/ExpensePrediction" element={<ExpensePrediction />} />
          <Route path="/TransactionList" element={<TransactionList />} />

          <Route path="/FilterByDateRange" element={<FilterByDateRange />} />
          <Route path="/FilterByMonth" element={<FilterByMonth />} />


          <Route path="/report" element={<ReportLayout />}>
            <Route path="day" element={<DailyReport />} />
            <Route path="month" element={<MonthlyReport />} />
            <Route path="year" element={<YearlyReport />} />
          </Route>
        </Route>

        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
