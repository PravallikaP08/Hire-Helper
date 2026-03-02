import React, { useEffect } from "react";
import { X, Star, CheckCircle, CalendarBlank, Briefcase } from "phosphor-react";

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function TaskModal({ task, onClose, onRequest }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!task) return null;

  return (
    <div
      className="hh-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Task details"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="hh-modal">
        <div className="hh-modal-header">
          <div>
            <h2>{task.title}</h2>
            <div style={{ marginTop: "0.35rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <span className="hh-badge">{task.category}</span>
              <span className="hh-badge">
                <Star size={14} weight="fill" />
                {task.rating.toFixed(1)}
              </span>
              <span className="hh-badge">{formatPrice(task.price)}/hr</span>
            </div>
          </div>

          <button
            type="button"
            className="hh-icon-btn"
            onClick={onClose}
            aria-label="Close"
            title="Close"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        <div className="hh-modal-body">
          <div className="hh-panel">
            <h3 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>
              Task description
            </h3>
            <p style={{ color: "var(--text-muted)", fontWeight: 600, lineHeight: 1.55 }}>
              {task.description}
            </p>

            <div className="hh-kv" style={{ marginTop: "1rem" }}>
              <div className="hh-kv-row">
                <span>Location</span>
                <div style={{ fontWeight: 900 }}>{task.location}</div>
              </div>
              <div className="hh-kv-row">
                <span>Time</span>
                <div style={{ fontWeight: 900 }}>{task.time}</div>
              </div>
            </div>
          </div>

          <div className="hh-panel">
            <h3 style={{ fontSize: "1rem", marginBottom: "0.7rem" }}>
              Helper details
            </h3>

            <div className="hh-helper">
              <img src={task.helper.photo} alt={task.helper.name} />
              <div style={{ minWidth: 0 }}>
                <strong>{task.helper.name}</strong>
                <div style={{ marginTop: "0.2rem" }}>
                  <small>
                    <Star size={14} weight="fill" /> {task.helper.rating.toFixed(1)} rating
                  </small>
                </div>
              </div>
            </div>

            <div className="hh-kv">
              <div className="hh-kv-row">
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                  <Briefcase size={16} weight="duotone" /> Experience
                </span>
                <div>{task.helper.experience}</div>
              </div>
              <div className="hh-kv-row">
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                  <CalendarBlank size={16} weight="duotone" /> Availability
                </span>
                <div>{task.helper.availability}</div>
              </div>
              <div className="hh-kv-row">
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
                  <CheckCircle size={16} weight="duotone" /> Verified
                </span>
                <div>Background checked</div>
              </div>
              <div className="hh-kv-row">
                <span>Why choose this helper</span>
                <div style={{ textAlign: "right", fontWeight: 600 }}>
                  {task.helper.whyChoose ||
                    "Trusted local helper with positive reviews and verified identity."}
                </div>
              </div>
            </div>

            <div style={{ marginTop: "1rem", display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
              <button
                type="button"
                className="hh-btn hh-btn-primary"
                style={{ flex: 1, minWidth: 180 }}
                onClick={() => onRequest(task)}
              >
                Request this helper
              </button>
              <button
                type="button"
                className="hh-btn hh-btn-ghost"
                style={{ flex: 1, minWidth: 160 }}
                onClick={onClose}
              >
                Not now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

