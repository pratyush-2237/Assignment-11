import React, { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import RevenueChart from "./components/RevenueChart";
import OrderPieChart from "./components/OrderPieChart";
import Filters from "./components/Filters";
import RecentOrders from "./components/RecentOrders";

import {
  MdCurrencyRupee,
  MdShoppingCart,
  MdPeople,
  MdTrendingUp
} from "react-icons/md";

function App() {
  const [filters, setFilters] = useState({
    date: "",
    category: "All",
    status: "All"
  });

  return (
    <div className="dashboard">
      <Sidebar />

      <main className="main-content">
        <Header />

        <div className="dashboard-content">

          <div className="stats-grid">
            <StatCard
              title="Total Revenue"
              value="₹8,45,000"
              change="+12.5% from last month"
              icon={<MdCurrencyRupee />}
              color="#e0e7ff"
            />

            <StatCard
              title="Total Sales"
              value="1,250"
              change="+8.2% from last month"
              icon={<MdTrendingUp />}
              color="#dcfce7"
            />

            <StatCard
              title="Total Orders"
              value="850"
              change="+10.4% from last month"
              icon={<MdShoppingCart />}
              color="#fef3c7"
            />

            <StatCard
              title="Customers"
              value="640"
              change="+6.8% from last month"
              icon={<MdPeople />}
              color="#fce7f3"
            />
          </div>

          <div className="filter-section">
            <h3>Filter Orders</h3>
            <Filters filters={filters} setFilters={setFilters} />
          </div>

          <div className="charts-grid">
            <RevenueChart />
            <OrderPieChart />
          </div>

          <RecentOrders filters={filters} />

        </div>
      </main>
    </div>
  );
}

export default App;