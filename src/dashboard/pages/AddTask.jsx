import React, { useState } from "react";
import { PlusCircle } from "phosphor-react";
import { TASK_CATEGORIES, TASKS } from "../data/tasks";
import { useNavigate } from "react-router-dom";

export default function AddTask() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    category: TASK_CATEGORIES[0],
    location: "",
    startTime: "",
    endTime: "",
    price: "",
    description: "",
    image: null,
    imageName: null,
  });

  const update = (key, value) => setForm((p) => ({ ...p, [key]: value }));

  const submit = (e) => {
    e.preventDefault();
    
    // Create new task object
    const newTask = {
      id: "t" + Date.now(),
      title: form.title,
      category: form.category,
      location: form.location,
      time: `${form.startTime.replace("T", " ")} to ${form.endTime.replace("T", " ")}`,
      rating: 5.0, // Default rating for new task
      price: Number(form.price),
      description: form.description,
      image: form.image || "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=600&auto=format&fit=crop",
      helper: {
        name: "Pending Helper",
        photo: "https://i.pravatar.cc/160?img=1",
        experience: "N/A",
        rating: 0,
        availability: "Pending",
        whyChoose: "Waiting for a helper to accept."
      }
    };

    // Add to TASKS store
    TASKS.unshift(newTask);
    localStorage.setItem("hh_tasks", JSON.stringify(TASKS));

    alert("Task created successfully! You can view it in your feed.");
    setForm({
      title: "",
      category: TASK_CATEGORIES[0],
      location: "",
      startTime: "",
      endTime: "",
      price: "",
      description: "",
      image: null,
      imageName: null,
    });
    navigate("/dashboard");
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
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    setForm(p => ({ ...p, image: reader.result, imageName: file.name }));
                  };
                  reader.readAsDataURL(file);
                } else {
                  setForm(p => ({ ...p, image: null, imageName: null }));
                }
              }}
            />
            {form.imageName ? (
              <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: "0.15rem" }}>
                Selected: {form.imageName}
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

