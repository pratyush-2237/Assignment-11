import React from "react";

const orders = [
  { id: "#ORD001", customer: "Rahul Sharma", product: "Laptop", category: "Electronics", amount: 55000, status: "Completed", date: "2026-12-15" },
  { id: "#ORD002", customer: "Priya Das", product: "Shoes", category: "Fashion", amount: 2500, status: "Processing", date: "2026-12-14" },
  { id: "#ORD003", customer: "Amit Roy", product: "Rice", category: "Grocery", amount: 1200, status: "Pending", date: "2026-12-13" },
  { id: "#ORD004", customer: "Sneha Paul", product: "Mobile", category: "Electronics", amount: 18000, status: "Cancelled", date: "2026-12-12" },
  { id: "#ORD005", customer: "Arjun Sen", product: "Watch", category: "Fashion", amount: 4500, status: "Completed", date: "2026-12-11" },
  { id: "#ORD006", customer: "Riya Roy", product: "Milk", category: "Grocery", amount: 500, status: "Processing", date: "2026-12-10" }
];

function RecentOrders({ filters }) {
  const filteredOrders = orders.filter((order) => {
    const dateMatch = !filters.date || order.date === filters.date;
    const categoryMatch = filters.category === "All" || order.category === filters.category;
    const statusMatch = filters.status === "All" || order.status === filters.status;

    return dateMatch && categoryMatch && statusMatch;
  });

  return (
    <div className="orders-card">
      <h3>Recent Orders</h3>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.product}</td>
                <td>₹{order.amount.toLocaleString("en-IN")}</td>
                <td>
                  <span className={`status ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </td>
                <td>{order.date}</td>
              </tr>
            ))}

            {filteredOrders.length === 0 && (
              <tr>
                <td colSpan="6">No orders found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentOrders;