import React from "react";
import Last7DaysChart from "./Last7DaysChart";
import YearChart from "./YearChart";
import TopCategoryCard from "./TopCategoryCard";

function DashboardPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard </h1>

      <div className="grid grid-cols-3 gap-6">
        <TopCategoryCard />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <Last7DaysChart />

        <YearChart />
      </div>
    </div>
  );
}

export default DashboardPage;
