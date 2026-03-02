import React, { useMemo, useState } from "react";
import { GearSix, CheckCircle } from "phosphor-react";

function getUserFromStorage() {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function Settings() {
  const user = useMemo(() => getUserFromStorage(), []);
  const [name, setName] = useState(user?.name || "User");
  const [email, setEmail] = useState(user?.email || "user@hirehelper.app");
  const [phone, setPhone] = useState(user?.phone || "");
  const [photoUrl, setPhotoUrl] = useState(user?.photo || "");
  const [password, setPassword] = useState("");
  const [notifications, setNotifications] = useState(true);
  const [saved, setSaved] = useState(false);

  const save = (e) => {
    e.preventDefault();
    const updated = {
      ...(user || {}),
      name,
      email,
      phone,
      photo: photoUrl || user?.photo,
      password: password || user?.password,
    };
    localStorage.setItem("user", JSON.stringify(updated));
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div>
      <div className="hh-page-header">
        <div className="hh-page-title">
          <h1>Settings</h1>
          <p>Manage your profile and preferences.</p>
        </div>
        <span className="hh-badge">
          <GearSix size={14} weight="duotone" />
          Account
        </span>
      </div>

      <div className="hh-panel">
        <form className="hh-form" onSubmit={save}>
          <div className="hh-field">
            <label>Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          <div className="hh-field">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="hh-field">
            <label>Phone number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 555 123 4567"
            />
          </div>

          <div className="hh-field">
            <label>Profile picture URL</label>
            <input
              type="url"
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder="https://"
            />
          </div>

          <div className="hh-field hh-field-full">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Update password (dummy only)"
            />
          </div>

          <div className="hh-field hh-field-full">
            <label>Preferences</label>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.75rem",
                border: "1px solid var(--border)",
                borderRadius: "16px",
                padding: "0.85rem",
                background: "white",
              }}
            >
              <div>
                <strong style={{ display: "block" }}>Notifications</strong>
                <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>
                  Get updates about requests and confirmations
                </span>
              </div>
              <label style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontWeight: 800 }}>
                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={(e) => setNotifications(e.target.checked)}
                />
                {notifications ? "On" : "Off"}
              </label>
            </div>
          </div>

          <div className="hh-field hh-field-full" style={{ display: "flex", justifyContent: "flex-end", gap: "0.6rem", flexWrap: "wrap" }}>
            {saved ? (
              <span className="hh-badge" style={{ background: "rgba(34,197,94,0.10)", borderColor: "rgba(34,197,94,0.22)", color: "#166534" }}>
                <CheckCircle size={14} weight="duotone" />
                Saved
              </span>
            ) : null}
            <button type="submit" className="hh-btn hh-btn-primary">
              Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

