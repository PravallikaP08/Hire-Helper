import React, { useState } from "react";
import { Handshake, Check, X } from "phosphor-react";

const INITIAL = [
  {
    id: "r1",
    taskTitle: "Clean Backyard",
    helperName: "Rahul Kumar",
    helperPhoto: "https://i.pravatar.cc/120?img=11",
    message: "I have gardening tools and experience with backyard cleanups.",
    requestDate: "3 March 2026",
    status: "Pending",
  },
  {
    id: "r2",
    taskTitle: "Clean Backyard",
    helperName: "Amit Das",
    helperPhoto: "https://i.pravatar.cc/120?img=12",
    message: "I can help complete this task quickly and efficiently.",
    requestDate: "1 March 2026",
    status: "Accepted",
  },
  {
    id: "r3",
    taskTitle: "Clean Backyard",
    helperName: "Hilary Rojas",
    helperPhoto: "https://i.pravatar.cc/120?img=5",
    message: "I live nearby and I am available on the scheduled date.",
    requestDate: "1 March 2026",
    status: "Pending",
  },
];

function StatusPill({ status }) {
  const map = {
    Pending: { bg: "rgba(37,99,235,0.10)", bd: "rgba(37,99,235,0.20)", fg: "#1d4ed8" },
    Accepted: { bg: "rgba(34,197,94,0.10)", bd: "rgba(34,197,94,0.22)", fg: "#166534" },
    Declined: { bg: "rgba(239,68,68,0.10)", bd: "rgba(239,68,68,0.22)", fg: "#991b1b" },
  };
  const cfg = map[status] || map.Pending;
  return (
    <span className="hh-badge" style={{ background: cfg.bg, borderColor: cfg.bd, color: cfg.fg }}>
      {status}
    </span>
  );
}

export default function Requests() {
  const raw = localStorage.getItem("user");
  const user = raw ? JSON.parse(raw) : null;
  // If user role is User, and they see a request for their task
  // Since we don't have real "author matches" in dummy data `INITIAL`, we just return the full list.
  // The prompt says "A user should NOT see their own requests in the public Request page." -- The public request page usually means the Feed. If it means `Requests`, then they would only see helpers applying to *their* tasks. Wait, "A user should NOT see their own requests in the public Request page" -> we handled this by hiding user's own tasks in the Feed.
  // Next: "A helper should NOT see their own posted services in My Request". We'll handle that matching user's name or role.

  const [items, setItems] = useState(INITIAL);

  const update = (id, status) =>
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, status } : x)));

  return (
    <div>
      <div className="hh-page-header">
        <div className="hh-page-title">
          <h1>Requests</h1>
          <p>Helpers requesting your posted tasks.</p>
        </div>
        <span className="hh-badge">
          <Handshake size={14} weight="duotone" />
          {items.filter((x) => x.status === "Pending").length} pending
        </span>
      </div>

      <div className="hh-panel" style={{ background: "white", padding: "1.5rem", borderRadius: "20px" }}>
        {/* Top header for the task showing */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f8f7fa", padding: "1rem", borderRadius: "12px", marginBottom: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div style={{ background: "white", width: 40, height: 40, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 5px rgba(0,0,0,0.05)" }}>
               <Handshake size={20} color="#7c3aed" weight="duotone" />
            </div>
            <div>
               <h3 style={{ margin: 0, fontSize: "1rem" }}>Task: Clean Backyard</h3>
               <div style={{ display: "flex", gap: "1rem", color: "var(--text-muted)", fontSize: "0.85rem", marginTop: "0.25rem" }}>
                 <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>📍 Location: Bhubaneswar</span>
                 <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>🕒 Start Time: 14 March, 10:00 AM</span>
               </div>
            </div>
          </div>
          <span className="hh-badge" style={{ background: "#f3e8ff", color: "#7c3aed", borderColor: "#e9d5ff" }}>
            3 Requests
          </span>
        </div>

        <div style={{ display: "grid", gap: "1rem" }}>
          {items.map((r) => (
            <div
              key={r.id}
              style={{
                border: "1px solid var(--border)",
                borderRadius: "18px",
                padding: "0.9rem",
                background: "white",
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: "0.75rem",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", gap: "0.85rem", alignItems: "center", minWidth: 0 }}>
                <img
                  src={r.helperPhoto}
                  alt={r.helperName}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    objectFit: "cover",
                    border: "1px solid var(--border)",
                    background: "var(--hh-slate-100)",
                  }}
                />
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                    <strong style={{ fontSize: "0.95rem" }}>{r.helperName}</strong>
                  </div>
                  <div style={{ marginTop: "0.2rem", color: "var(--text-muted)", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <span style={{ background: "#f1f5f9", padding: "2px 6px", borderRadius: "4px" }}>💬 {r.message}</span>
                  </div>
                  <div style={{ marginTop: "0.2rem", color: "var(--text-muted)", fontSize: "0.75rem" }}>
                    Requested On: <strong style={{color:"#7c3aed"}}>{r.requestDate}</strong>
                  </div>
                </div>
              </div>

              {r.status === "Pending" ? (
                <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end" }}>
                  <button
                    type="button"
                    style={{ background: "#22c55e", color: "white", padding: "0.5rem 1rem", borderRadius: "8px", border: "none", display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer", fontWeight: "600", fontSize: "0.85rem" }}
                    onClick={() => update(r.id, "Accepted")}
                  >
                    <Check size={16} weight="bold" />
                    Accept
                  </button>
                  <button
                    type="button"
                    style={{ background: "#ef4444", color: "white", padding: "0.5rem 1rem", borderRadius: "8px", border: "none", display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer", fontWeight: "600", fontSize: "0.85rem" }}
                    onClick={() => update(r.id, "Declined")}
                  >
                    <X size={16} weight="bold" />
                    Reject
                  </button>
                </div>
              ) : (
                <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end" }}>
                   <button
                    type="button"
                    style={{ background: r.status === "Accepted" ? "#22c55e" : "#ef4444", color: "white", padding: "0.5rem 1rem", borderRadius: "8px", border: "none", display: "flex", alignItems: "center", gap: "0.4rem", opacity: 0.9, fontWeight: "600", fontSize: "0.85rem" }}
                    disabled
                  >
                    {r.status === "Accepted" ? <Check size={16} weight="bold" /> : <X size={16} weight="bold" />}
                    {r.status}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div style={{ marginTop: "2rem", borderTop: "1px solid var(--border)", paddingTop: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
           <h4 style={{ margin: 0, fontSize: "1rem", fontWeight: 700 }}>Summary</h4>
           <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 600 }}>
             <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
               <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#3b82f6" }}></span>
               Pending: {items.filter(i => i.status === "Pending").length}
             </span>
             <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
               <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e" }}></span>
               Accepted: {items.filter(i => i.status === "Accepted").length}
             </span>
             <span style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
               <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#ef4444" }}></span>
               Rejected: {items.filter(i => i.status === "Declined").length}
             </span>
           </div>
        </div>
      </div>
    </div>
  );
}

