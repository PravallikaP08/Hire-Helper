import React, { useMemo, useState } from "react";
import { ClipboardText, CheckCircle, ClockClockwise } from "phosphor-react";

const MY_TASKS = [
  {
    id: "mt1",
    title: "Assemble IKEA Desk",
    category: "Repairs",
    location: "Manhattan, NY",
    when: "Fri · 5:00 PM",
    budget: 80,
    status: "Pending",
  },
  {
    id: "mt2",
    title: "Weekly Apartment Cleaning",
    category: "Cleaning",
    location: "Brooklyn, NY",
    when: "Sun · 11:00 AM",
    budget: 120,
    status: "Accepted",
  },
  {
    id: "mt3",
    title: "Lawn Mowing & Trimming",
    category: "Gardening",
    location: "Queens, NY",
    when: "Next week · Tue",
    budget: 70,
    status: "Completed",
  },
];

function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

function StatusPill({ status }) {
  const map = {
    Pending: { bg: "rgba(37,99,235,0.10)", bd: "rgba(37,99,235,0.20)", fg: "#1d4ed8", icon: ClipboardText },
    Accepted: { bg: "rgba(234,88,12,0.10)", bd: "rgba(234,88,12,0.22)", fg: "#9a3412", icon: ClockClockwise },
    Completed: { bg: "rgba(34,197,94,0.10)", bd: "rgba(34,197,94,0.22)", fg: "#166534", icon: CheckCircle },
  };
  const cfg = map[status] || map.Open;
  const Icon = cfg.icon;
  return (
    <span
      className="hh-badge"
      style={{ background: cfg.bg, borderColor: cfg.bd, color: cfg.fg }}
    >
      <Icon size={14} weight="duotone" />
      {status}
    </span>
  );
}

export default function MyTasks() {
  const [items] = useState(MY_TASKS);

  const summary = useMemo(() => {
    const open = items.filter((x) => x.status === "Pending").length;
    const prog = items.filter((x) => x.status === "Accepted").length;
    const done = items.filter((x) => x.status === "Completed").length;
    return { open, prog, done };
  }, [items]);

  return (
    <div>
      <div className="hh-page-header">
        <div className="hh-page-title">
          <h1>My Tasks</h1>
          <p>Tasks you’ve posted and their current status.</p>
        </div>

        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <span className="hh-badge">Pending: {summary.open}</span>
          <span className="hh-badge">Accepted: {summary.prog}</span>
          <span className="hh-badge">Completed: {summary.done}</span>
        </div>
      </div>

      <div className="hh-panel">
        <div style={{ display: "grid", gap: "0.75rem" }}>
          {items.map((t) => (
            <div
              key={t.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                padding: "0.85rem",
                borderRadius: "16px",
                border: "1px solid var(--border)",
                background: "white",
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", alignItems: "center" }}>
                  <strong style={{ fontSize: "1rem" }}>{t.title}</strong>
                  <span className="hh-badge">{t.category}</span>
                  <StatusPill status={t.status} />
                </div>
                <div style={{ marginTop: "0.25rem", color: "var(--text-muted)", fontWeight: 700 }}>
                  {t.location} · {t.when}
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexShrink: 0 }}>
                <div className="hh-price">{formatPrice(t.budget)}</div>
                <button type="button" className="hh-btn hh-btn-ghost">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

