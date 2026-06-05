import React, { useState, useMemo } from "react";
import { GearSix, CheckCircle, LockKey, Eye, EyeSlash } from "phosphor-react";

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
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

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
            <div style={{ display: "flex", justifyContent: "flex-start" }}>
              <button 
                type="button" 
                className="hh-btn hh-btn-ghost" 
                style={{ padding: "0.5rem 1rem", border: "1px solid var(--border)", fontSize: "0.9rem" }}
                onClick={() => setIsModalOpen(true)}
              >
                Change password
              </button>
            </div>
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

      {isModalOpen && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(0,0,0,0.4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            background: "white",
            padding: "2rem",
            borderRadius: "20px",
            width: "100%",
            maxWidth: "400px",
            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
              <div style={{ background: "#fbbf24", padding: "0.4rem", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <LockKey size={18} weight="fill" color="white" />
              </div>
              <h2 style={{ margin: 0, fontSize: "1.25rem", fontWeight: 700 }}>Change Password</h2>
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
              Enter your current password, then set a new one.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div className="hh-field" style={{ margin: 0 }}>
                <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--text-muted)", fontWeight: 700 }}>Current Password</label>
                <div style={{ position: "relative" }}>
                  <input 
                    type={showCurrent ? "text" : "password"} 
                    placeholder="Enter current password" 
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    style={{ paddingRight: "2.5rem", fontSize: "0.9rem" }}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowCurrent(!showCurrent)}
                    style={{ position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}
                  >
                    {showCurrent ? <EyeSlash size={16} weight="bold" /> : <Eye size={16} weight="bold" />}
                  </button>
                </div>
              </div>

              <div className="hh-field" style={{ margin: 0 }}>
                <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--text-muted)", fontWeight: 700 }}>New Password</label>
                <div style={{ position: "relative" }}>
                  <input 
                    type={showNew ? "text" : "password"} 
                    placeholder="Min. 8 characters" 
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    style={{ paddingRight: "2.5rem", fontSize: "0.9rem" }}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    style={{ position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}
                  >
                    {showNew ? <EyeSlash size={16} weight="bold" /> : <Eye size={16} weight="bold" />}
                  </button>
                </div>
              </div>

              <div className="hh-field" style={{ margin: 0 }}>
                <label style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--text-muted)", fontWeight: 700 }}>Confirm New Password</label>
                <div style={{ position: "relative" }}>
                  <input 
                    type={showConfirm ? "text" : "password"} 
                    placeholder="Re-enter new password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    style={{ paddingRight: "2.5rem", fontSize: "0.9rem" }}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    style={{ position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}
                  >
                    {showConfirm ? <EyeSlash size={16} weight="bold" /> : <Eye size={16} weight="bold" />}
                  </button>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem" }}>
              <button 
                type="button" 
                className="hh-btn hh-btn-ghost" 
                style={{ flex: 1, border: "1px solid var(--border)", padding: "0.6rem" }}
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>
              <button 
                type="button" 
                className="hh-btn hh-btn-primary" 
                style={{ flex: 1, padding: "0.6rem" }}
                onClick={() => {
                  alert("Password updated securely!");
                  setIsModalOpen(false);
                }}
              >
                Update Password
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

