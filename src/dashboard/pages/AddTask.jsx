import React, { useState } from "react";
import { PlusCircle } from "phosphor-react";
import { TASK_CATEGORIES } from "../data/tasks";

export default function AddTask() {
  const [form, setForm] = useState({
    title: "",
    category: TASK_CATEGORIES[0],
    location: "",
    startTime: "",
    endTime: "",
    price: "",
    description: "",
    image: null,
  });

  const update = (key, value) => setForm((p) => ({ ...p, [key]: value }));

  const submit = (e) => {
    e.preventDefault();
    alert("Task created (dummy). It will appear in your My Tasks in a real backend.");
    setForm({
      title: "",
      category: TASK_CATEGORIES[0],
      location: "",
      startTime: "",
      endTime: "",
      price: "",
      description: "",
      image: null,
    });
  };

  return (
    <div>
      <div className="hh-page-header">
        <div className="hh-page-title">
          <h1>Add Task</h1>
          <p>Create a new task so helpers can request it.</p>
        </div>
      </div>

      <div className="hh-panel">
        <form className="hh-form" onSubmit={submit}>
          <div className="hh-field hh-field-full">
            <label>Task title</label>
            <input
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="e.g., Fix kitchen sink leak"
              required
            />
          </div>

          <div className="hh-field">
            <label>Category</label>
            <select
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
            >
              {TASK_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="hh-field">
            <label>Location</label>
            <input
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              placeholder="City, Neighborhood"
              required
            />
          </div>

          <div className="hh-field">
            <label>Start time</label>
            <input
              type="datetime-local"
              value={form.startTime}
              onChange={(e) => update("startTime", e.target.value)}
              required
            />
          </div>

          <div className="hh-field">
            <label>End time</label>
            <input
              type="datetime-local"
              value={form.endTime}
              onChange={(e) => update("endTime", e.target.value)}
              required
            />
          </div>

          <div className="hh-field">
            <label>Budget (per hour)</label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => update("price", e.target.value)}
              placeholder="e.g., 80"
              min="0"
              required
            />
          </div>

          <div className="hh-field hh-field-full">
            <label>Description</label>
            <textarea
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Describe the task, scope, and any notes for the helper..."
              required
            />
          </div>

          <div className="hh-field hh-field-full">
            <label>Task image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                update("image", file);
              }}
            />
            {form.image ? (
              <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.15rem" }}>
                Selected: {form.image.name}
              </span>
            ) : (
              <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.15rem" }}>
                Optional · upload a photo of the issue or area.
              </span>
            )}
          </div>

          <div className="hh-field hh-field-full" style={{ display: "flex", justifyContent: "flex-end" }}>
            <button type="submit" className="hh-btn hh-btn-primary">
              <PlusCircle size={18} weight="bold" />
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

