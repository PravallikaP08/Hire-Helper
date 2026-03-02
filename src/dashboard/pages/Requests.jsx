import React, { useState } from "react";
import { Handshake, Check, X } from "phosphor-react";

const INITIAL = [
  {
    id: "r1",
    taskTitle: "Assemble IKEA Desk",
    helperName: "Daniel Lee",
    helperPhoto: "https://i.pravatar.cc/120?img=20",
    message: "I can do this in 60–90 mins. I have all tools needed.",
    status: "Pending",
  },
  {
    id: "r2",
    taskTitle: "Weekly Apartment Cleaning",
    helperName: "Aisha Khan",
    helperPhoto: "https://i.pravatar.cc/120?img=5",
    message: "Available Sunday morning. Can bring eco-friendly supplies if needed.",
    status: "Pending",
  },
  {
    id: "r3",
    taskTitle: "Fix Leaky Faucet",
    helperName: "Sarah Johnson",
    helperPhoto: "https://i.pravatar.cc/120?img=47",
    message: "Can come today evening. Will check valves + replace washer.",
    status: "Accepted",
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

      <div className="hh-panel">
        <div style={{ display: "grid", gap: "0.75rem" }}>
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
                  <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap" }}>
                    <strong>{r.helperName}</strong>
                    <StatusPill status={r.status} />
                  </div>
                  <div style={{ marginTop: "0.15rem", color: "var(--text-muted)", fontWeight: 700 }}>
                    Task: {r.taskTitle}
                  </div>
                  <div style={{ marginTop: "0.35rem", color: "var(--text-muted)", fontWeight: 600, lineHeight: 1.45 }}>
                    “{r.message}”
                  </div>
                </div>
              </div>

              {r.status === "Pending" ? (
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "flex-end" }}>
                  <button
                    type="button"
                    className="hh-btn hh-btn-primary"
                    onClick={() => update(r.id, "Accepted")}
                    title="Accept"
                  >
                    <Check size={18} weight="bold" />
                    Accept
                  </button>
                  <button
                    type="button"
                    className="hh-btn hh-btn-ghost"
                    onClick={() => update(r.id, "Declined")}
                    title="Decline"
                  >
                    <X size={18} weight="bold" />
                    Decline
                  </button>
                </div>
              ) : (
                <button type="button" className="hh-btn hh-btn-ghost" disabled>
                  {r.status}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

