import React from "react";
import { MapPin, Clock, Star, Trash } from "phosphor-react";

function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function TaskCard({ task, onOpen, onDelete }) {
  return (
    <article
      className="hh-task-card"
      role="button"
      tabIndex={0}
      onClick={() => onOpen(task)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onOpen(task);
      }}
      aria-label={`Open details for ${task.title}`}
    >
      {task.image && (
        <div className="hh-task-image-wrapper">
          <img src={task.image} alt={task.title} className="hh-task-image" />
        </div>
      )}
      <div className="hh-task-top">
        <div>
          <h3>{task.title}</h3>
          <div style={{ marginTop: "0.35rem" }}>
            <span className="hh-badge">{task.category}</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          {onDelete && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(task.id);
              }}
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: "4px",
                color: "#ef4444",
                display: "flex"
              }}
              title="Delete task"
            >
              <Trash size={18} weight="fill" />
            </button>
          )}
          <span className="hh-badge">
            <Star size={14} weight="fill" />
            {task.rating.toFixed(1)}
          </span>
        </div>
      </div>

      <div className="hh-task-meta">
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
          <MapPin size={16} weight="duotone" />
          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {task.location}
          </span>
        </div>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", justifyContent: "flex-end" }}>
          <Clock size={16} weight="duotone" />
          <span>{task.time}</span>
        </div>
      </div>

      <p className="hh-task-desc">{task.description}</p>

      <div className="hh-task-footer">
        <div>
          <div className="hh-price">{formatPrice(task.price)}/hr</div>
          <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 600 }}>
            Cost per hour
          </div>
        </div>
        <button
          type="button"
          className="hh-btn hh-btn-primary"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(task);
          }}
        >
          Request Help
        </button>
      </div>
    </article>
  );
}

