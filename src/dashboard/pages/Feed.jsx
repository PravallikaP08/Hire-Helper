import React, { useMemo, useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { FunnelSimple, XCircle, MapPin } from "phosphor-react";

import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";
import { TASKS, NEARBY_HELPERS } from "../data/tasks";

export default function Feed() {
  const { searchQuery, setSearchQuery } = useOutletContext();
  const [selectedTask, setSelectedTask] = useState(null);
  const [tasksState, setTasksState] = useState(TASKS);

  useEffect(() => {
    setTasksState([...TASKS]);
  }, []);

  const handleDelete = (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      const index = TASKS.findIndex(t => t.id === taskId);
      if (index !== -1) {
        TASKS.splice(index, 1);
        localStorage.setItem("hh_tasks", JSON.stringify(TASKS));
      }
      setTasksState([...TASKS]);
    }
  };

  const filtered = useMemo(() => {
    let result = tasksState;
    const raw = localStorage.getItem("user");
    const user = raw ? JSON.parse(raw) : null;

    // Role-based visibility for Feed
    if (user && user.role === "User") {
      result = result.filter(t => t.authorId !== user.email);
    }

    const q = (searchQuery || "").trim().toLowerCase();
    if (!q) return result;
    return result.filter((t) => {
      const haystack = [
        t.title,
        t.category,
        t.location,
        t.time,
        t.description,
        ...(t.helpers ? t.helpers.map(h => h.name) : [])
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery, tasksState]);

  const handleRequest = (task, helper) => {
    alert(`Request sent to ${helper.name} for "${task.title}".`);
    setSelectedTask(null);
  };

  return (
    <div>
      <div className="hh-page-header">
        <div className="hh-page-title">
          <h1>Feed</h1>
          <p>Find trusted helpers for plumbing, cleaning, moving, gardening, and repairs.</p>
        </div>

        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", alignItems: "center" }}>
          <span className="hh-badge">
            <FunnelSimple size={14} weight="bold" />
            {filtered.length} tasks
          </span>
          {searchQuery ? (
            <button
              type="button"
              className="hh-btn hh-btn-ghost"
              onClick={() => setSearchQuery("")}
              title="Clear search"
            >
              <XCircle size={18} weight="duotone" />
              Clear
            </button>
          ) : null}
        </div>
      </div>

      {filtered.length ? (
        <section className="hh-cards">
          {filtered.map((task) => (
            <TaskCard key={task.id} task={task} onOpen={setSelectedTask} onDelete={handleDelete} />
          ))}
        </section>
      ) : (
        <div className="hh-panel">
          <h3 style={{ fontSize: "1rem" }}>No tasks found</h3>
          <p style={{ marginTop: "0.35rem", color: "var(--text-muted)", fontWeight: 600 }}>
            Try a different search term or clear the filter.
          </p>
          <div style={{ marginTop: "0.85rem" }}>
            <button
              type="button"
              className="hh-btn hh-btn-primary"
              onClick={() => setSearchQuery("")}
            >
              Clear search
            </button>
          </div>
        </div>
      )}

      <section className="hh-nearby">
        <div className="hh-page-header" style={{ marginTop: "1.5rem", marginBottom: "0.75rem" }}>
          <div className="hh-page-title">
            <h2 style={{ fontSize: "1.1rem" }}>Nearby helpers</h2>
            <p>Based on your current city (dummy suggestions).</p>
          </div>
        </div>

        <div className="hh-nearby-grid">
          {NEARBY_HELPERS.map((h) => (
            <div key={h.id} className="hh-nearby-card">
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <div className="hh-nearby-avatar">
                  <MapPin size={16} weight="fill" />
                </div>
                <div>
                  <strong>{h.name}</strong>
                  <div style={{ fontSize: "0.86rem", color: "var(--text-muted)", fontWeight: 600 }}>
                    {h.skill}
                  </div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: "0.86rem", fontWeight: 700 }}>{h.distance} away</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 600 }}>
                  {h.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <TaskModal
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onRequest={handleRequest}
      />
    </div>
  );
}

