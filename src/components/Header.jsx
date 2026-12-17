import React from "react";
import { MdNotifications, MdSearch } from "react-icons/md";

function Header() {
  return (
    <header className="header">
      <div>
        <h2>Dashboard Overview</h2>
        <p>Welcome back! Here's what's happening with your store.</p>
      </div>

      <div className="header-right">
        <div className="search-box">
          <MdSearch />
          <input type="text" placeholder="Search..." />
        </div>

        <MdNotifications className="notification" />

        <div className="profile">
          <div className="avatar">A</div>
          <div>
            <strong>Admin User</strong>
            <small>Administrator</small>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;