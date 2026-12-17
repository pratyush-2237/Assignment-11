import React from "react";

function Filters({ filters, setFilters }) {
  return (
    <div className="filters">
      <input
        type="date"
        value={filters.date}
        onChange={(e) =>
          setFilters({ ...filters, date: e.target.value })
        }
      />

      <select
        value={filters.category}
        onChange={(e) =>
          setFilters({ ...filters, category: e.target.value })
        }
      >
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Fashion">Fashion</option>
        <option value="Grocery">Grocery</option>
      </select>

      <select
        value={filters.status}
        onChange={(e) =>
          setFilters({ ...filters, status: e.target.value })
        }
      >
        <option value="All">All Status</option>
        <option value="Completed">Completed</option>
        <option value="Processing">Processing</option>
        <option value="Pending">Pending</option>
        <option value="Cancelled">Cancelled</option>
      </select>

      <button onClick={() =>
        setFilters({ date: "", category: "All", status: "All" })
      }>
        Reset Filters
      </button>
    </div>
  );
}

export default Filters;