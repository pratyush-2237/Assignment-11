import React from "react";
import {
  MdDashboard,
  MdShoppingCart,
  MdPeople,
  MdInventory,
  MdBarChart,
  MdSettings
} from "react-icons/md";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">Smart<span>Dash</span></h2>

      <p className="menu-title">MENU</p>

      <nav>
        <a className="active"><MdDashboard /> Dashboard</a>
        <a><MdShoppingCart /> Orders</a>
        <a><MdPeople /> Customers</a>
        <a><MdInventory /> Products</a>
        <a><MdBarChart /> Analytics</a>
      </nav>

      <div className="sidebar-bottom">
        <a><MdSettings /> Settings</a>
      </div>
    </aside>
  );
}

export default Sidebar;