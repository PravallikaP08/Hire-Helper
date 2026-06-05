import React, { useState } from "react";
import { PaperPlaneTilt } from "phosphor-react";

const INITIAL = [
  {
    id: "mr1",
    taskTitle: "Clean Backyard",
    location: "Bhubaneswar",
    ownerInitial: "R",
    ownerName: "Rahul",
    date: "2 March 2026",
    status: "Pending",
    icon: "🌱"
  },
  {
    id: "mr2",
    taskTitle: "Fix Leaky Faucet",
    location: "Patna",
    ownerInitial: "A",
    ownerName: "Anita",
    date: "25 Feb 2026",
    status: "Accepted",
    icon: "🔧"
  },
  {
    id: "mr3",
    taskTitle: "Move Furniture",
    location: "Rourkela",
    ownerInitial: "V",
    ownerName: "Vikram",
    date: "18 Feb 2026",
    status: "Rejected",
    icon: "📦"
  },
  {
    id: "mr4",
    taskTitle: "Tutoring Math",
    location: "Cuttack",
    ownerInitial: "A",
    ownerName: "Amit",
    date: "12 Jan 2026",
    status: "Accepted",
    icon: "📐"
  },
  {
    id: "mr5",
    taskTitle: "Repair Kitchen",
    location: "Mumbai",
    ownerInitial: "S",
    ownerName: "Samir",
    date: "3 March 2026",
    status: "Pending",
    icon: "🍳"
  },
];

function StatusBadge({ status }) {
  const map = {
    Pending: { bg: "#fef3c7", color: "#d97706", dot: "#f59e0b" },
    Accepted: { bg: "#dcfce7", color: "#16a34a", dot: "#22c55e" },
    Rejected: { bg: "#fee2e2", color: "#dc2626", dot: "#ef4444" },
  };
  const cfg = map[status] || map.Pending;
  return (
    <span style={{ 
      background: cfg.bg, 
      color: cfg.color, 
      padding: "0.25rem 0.65rem", 
      borderRadius: "20px",
      fontSize: "0.75rem",
      fontWeight: "600",
      display: "inline-flex",
      alignItems: "center",
      gap: "0.4rem"
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: cfg.dot }}></span>
      {status}
    </span>
  );
}

export default function MyRequests() {
  const [items] = useState(INITIAL);
  const [activeTab, setActiveTab] = useState("All Requests");

  const summary = {
    Total: items.length,
    Pending: items.filter(x => x.status === "Pending").length,
    Accepted: items.filter(x => x.status === "Accepted").length,
    Rejected: items.filter(x => x.status === "Rejected").length,
  };

  const tabs = ["All Requests", "Pending", "Accepted", "Rejected"];

  const filteredItems = items.filter(item => {
    if (activeTab === "All Requests") return true;
    return item.status === activeTab;
  });

  return (
    <div>
      <div className="hh-page-header">
        <div className="hh-page-title">
          <h1>My Requests</h1>
          <p>Track all the tasks you requested to help</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
        {Object.entries(summary).map(([label, count], idx) => {
          const colors = ["#4f46e5", "#f59e0b", "#22c55e", "#ef4444"];
          return (
            <div key={label} style={{ background: "white", padding: "1.25rem", borderRadius: "16px", border: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
              <span style={{ fontSize: "1.5rem", fontWeight: "700", color: colors[idx] }}>{count}</span>
              <span style={{ color: "var(--text-muted)", fontSize: "0.85rem", fontWeight: "600" }}>{label}</span>
            </div>
          );
        })}
      </div>

      <div className="hh-panel" style={{ background: "white", padding: "1.5rem", borderRadius: "20px" }}>
        {/* Tabs */}
        <div style={{ display: "flex", gap: "1rem", borderBottom: "1px solid var(--border)", paddingBottom: "1rem", marginBottom: "1.5rem" }}>
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: activeTab === tab ? "#1e1b4b" : "transparent",
                color: activeTab === tab ? "white" : "var(--text-muted)",
                border: "none",
                padding: "0.5rem 1rem",
                borderRadius: "20px",
                fontWeight: "600",
                fontSize: "0.85rem",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Table */}
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
              <tr style={{ color: "var(--text-muted)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                <th style={{ padding: "1rem" }}>Task</th>
                <th style={{ padding: "1rem" }}>Location</th>
                <th style={{ padding: "1rem" }}>Owner</th>
                <th style={{ padding: "1rem" }}>Date</th>
                <th style={{ padding: "1rem" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item, idx) => (
                <tr key={item.id} style={{ borderTop: idx !== 0 ? "1px solid var(--border)" : "none" }}>
                  <td style={{ padding: "1rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <span style={{ background: "#f8f9fa", width: 36, height: 36, borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}>
                        {item.icon}
                      </span>
                      <strong style={{ fontSize: "0.9rem" }}>{item.taskTitle}</strong>
                    </div>
                  </td>
                  <td style={{ padding: "1rem", fontSize: "0.85rem", fontWeight: "500" }}>📍 {item.location}</td>
                  <td style={{ padding: "1rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#4f46e5", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: "700" }}>
                        {item.ownerInitial}
                      </div>
                      <span style={{ fontSize: "0.85rem", fontWeight: "600" }}>{item.ownerName}</span>
                    </div>
                  </td>
                  <td style={{ padding: "1rem", fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: "500" }}>
                    📅 {item.date}
                  </td>
                  <td style={{ padding: "1rem" }}>
                    <StatusBadge status={item.status} />
                  </td>
                </tr>
              ))}
              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ padding: "2rem", textAlign: "center", color: "var(--text-muted)", fontSize: "0.9rem" }}>
                    No requests found for this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

