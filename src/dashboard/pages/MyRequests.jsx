import React, { useState } from "react";
import { PaperPlaneTilt } from "phosphor-react";

const INITIAL = [
  {
    id: "mr1",
    taskTitle: "Garden Cleanup",
    helperName: "Mila Davis",
    helperPhoto: "https://i.pravatar.cc/120?img=33",
    status: "Pending",
    eta: "Waiting for confirmation",
  },
  {
    id: "mr2",
    taskTitle: "Deep Clean Apartment",
    helperName: "Aisha Khan",
    helperPhoto: "https://i.pravatar.cc/120?img=5",
    status: "Accepted",
    eta: "Scheduled for tomorrow · 9:00 AM",
  },
  {
    id: "mr3",
    taskTitle: "Wall Shelf Installation",
    helperName: "Daniel Lee",
    helperPhoto: "https://i.pravatar.cc/120?img=20",
    status: "Declined",
    eta: "Try requesting another helper",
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

export default function MyRequests() {
  const [items, setItems] = useState(INITIAL);

  const cancel = (id) =>
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, status: "Declined", eta: "Cancelled" } : x)));

  return (
    <div>
      <div className="hh-page-header">
        <div className="hh-page-title">
          <h1>My Requests</h1>
          <p>Requests you’ve sent to helpers.</p>
        </div>
        <span className="hh-badge">
          <PaperPlaneTilt size={14} weight="duotone" />
          {items.length} total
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
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                flexWrap: "wrap",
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
                    <strong>{r.taskTitle}</strong>
                    <StatusPill status={r.status} />
                  </div>
                  <div style={{ marginTop: "0.15rem", color: "var(--text-muted)", fontWeight: 700 }}>
                    Helper: {r.helperName}
                  </div>
                  <div style={{ marginTop: "0.35rem", color: "var(--text-muted)", fontWeight: 600 }}>
                    {r.eta}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <button type="button" className="hh-btn hh-btn-ghost">
                  View
                </button>
                {r.status === "Pending" ? (
                  <button type="button" className="hh-btn hh-btn-primary" onClick={() => cancel(r.id)}>
                    Cancel
                  </button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

