// src/pages/Orders.jsx
import React from "react";
import "./../styles/dashboard.css"; // ensure styling

export default function Orders() {
  const orders = [
    {
      id: "#CM9801",
      user: { name: "Natali Craig", avatar: "https://i.pravatar.cc/40?img=1" },
      project: "Landing Page",
      address: "Meadow Lane Oakland",
      date: "Just now",
      status: { text: "In Progress", color: "#3b82f6" },
    },
    {
      id: "#CM9802",
      user: { name: "Kate Morrison", avatar: "https://i.pravatar.cc/40?img=2" },
      project: "CRM Admin pages",
      address: "Larry San Francisco",
      date: "A minute ago",
      status: { text: "Complete", color: "#22c55e" },
    },
    {
      id: "#CM9803",
      user: { name: "Drew Cano", avatar: "https://i.pravatar.cc/40?img=3" },
      project: "Client Project",
      address: "Bagwell Avenue Ocala",
      date: "1 hour ago",
      status: { text: "Pending", color: "#facc15" },
    },
    {
      id: "#CM9804",
      user: { name: "Orlando Diggs", avatar: "https://i.pravatar.cc/40?img=4" },
      project: "Admin Dashboard",
      address: "Washburn Baton Rouge",
      date: "Yesterday",
      status: { text: "Approved", color: "#f97316" },
    },
    {
      id: "#CM9805",
      user: { name: "Andi Lane", avatar: "https://i.pravatar.cc/40?img=5" },
      project: "App Landing Page",
      address: "Nest Lane Olivette",
      date: "Feb 2, 2023",
      status: { text: "Rejected", color: "#ef4444" },
    },
  ];

  return (
    <div className="card">
      <h2 style={{ margin: "0 0 15px 0" }}>Order List</h2>
      <table className="orders-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>User</th>
            <th>Project</th>
            <th>Address</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, idx) => (
            <tr key={idx}>
              <td>{order.id}</td>
              <td style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <img
                  src={order.user.avatar}
                  alt={order.user.name}
                  style={{ width: 32, height: 32, borderRadius: "50%" }}
                />
                {order.user.name}
              </td>
              <td>{order.project}</td>
              <td>{order.address}</td>
              <td>📅 {order.date}</td>
              <td>
                <span
                  style={{
                    color: order.status.color,
                    fontWeight: 600,
                  }}
                >
                  {order.status.text}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div style={{ marginTop: "15px", display: "flex", justifyContent: "center", gap: "10px" }}>
        {[1, 2, 3, 4, 5].map((page) => (
          <button
            key={page}
            style={{
              padding: "6px 12px",
              background: page === 1 ? "#1e293b" : "transparent",
              color: "white",
              border: "1px solid #334155",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  );
}
