import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MagnifyingGlass, Bell, List, CaretDown, Check } from "phosphor-react";

const MOCK_NOTIFICATIONS = [
  {
    id: "n1",
    name: "Brigid Dawson",
    avatar: "https://i.pravatar.cc/150?img=5",
    action: "requested your task",
    task: "Clean Backyard",
    time: "2 hours ago",
    unread: true,
  },
  {
    id: "n2",
    name: "John Dwyer",
    avatar: "https://i.pravatar.cc/150?img=11",
    action: "requested your task",
    task: "Tutoring Math",
    time: "Yesterday",
    unread: true,
  },
  {
    id: "n3",
    name: "Shannon Shaw",
    avatar: "https://i.pravatar.cc/150?img=43",
    action: "has been marked the task",
    task: "Move Furniture",
    subtext: "completed",
    time: "4 days ago",
    unread: false,
  },
  {
    id: "n4",
    name: "Tim Hellman",
    avatar: "https://i.pravatar.cc/150?img=15",
    action: "requested your task",
    task: "Fix Leaky Faucet",
    time: "Tuesday",
    unread: false,
  },
];

function getUserFromStorage() {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function TopNav({
  searchQuery,
  onSearchQueryChange,
  onOpenSidebar,
}) {
  const user = getUserFromStorage();
  const name = user?.name || "User";
  const email = user?.email || "user@hirehelper.app";
  const photo = user?.photo || "https://upload.wikimedia.org/wikipedia/commons/7/7c/Profile_avatar_placeholder_large.png";

  const [open, setOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const menuRef = useRef(null);
  const notifRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e) => {
      // Handle profile menu click outside
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
      // Handle notifications click outside
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="hh-topbar">
      <div className="hh-topbar-inner">
        <div className="hh-topbar-left">
          <button
            type="button"
            className="hh-icon-btn hh-menu-btn"
            onClick={onOpenSidebar}
            aria-label="Open menu"
            title="Menu"
          >
            <List size={20} weight="bold" />
          </button>

          <div className="hh-search" role="search">
            <MagnifyingGlass size={18} weight="bold" color="var(--text-muted)" />
            <input
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="Search tasks by title, category, or location..."
              aria-label="Search tasks"
            />
          </div>
        </div>

        <div className="hh-topbar-right">
          <div className="hh-profile-wrapper" ref={notifRef}>
            <button
              type="button"
              className="hh-icon-btn hh-notif"
              aria-label="Notifications"
              title="Notifications"
              onClick={() => setNotifOpen((v) => !v)}
            >
              <Bell size={20} weight="duotone" />
              {MOCK_NOTIFICATIONS.some(n => n.unread) && <span className="hh-dot" />}
            </button>

            {notifOpen ? (
              <div 
                className="hh-profile-menu" 
                style={{ 
                  right: -10, 
                  width: "350px", 
                  padding: 0, 
                  boxShadow: "0 10px 40px -10px rgba(0,0,0,0.15)",
                  overflow: "hidden"
                }}
              >
                <div style={{ 
                  background: "#7c3aed", 
                  color: "white", 
                  padding: "1rem", 
                  fontWeight: "600",
                  fontSize: "1rem"
                }}>
                  Notifications
                </div>
                
                <div style={{ maxHeight: "350px", overflowY: "auto", padding: "0.5rem 0" }}>
                  {MOCK_NOTIFICATIONS.map((notif) => (
                    <div 
                      key={notif.id} 
                      style={{ 
                        display: "flex", 
                        gap: "0.75rem", 
                        padding: "0.75rem 1rem",
                        borderBottom: "1px solid var(--border)",
                        position: "relative"
                      }}
                    >
                      <img 
                        src={notif.avatar} 
                        alt={notif.name} 
                        style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover" }} 
                      />
                      <div style={{ flex: 1, fontSize: "0.85rem", lineHeight: "1.4" }}>
                        <div>
                          <strong>{notif.name}</strong> {notif.action} <br />
                          "{notif.task}" {notif.subtext}
                        </div>
                        <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginTop: "0.25rem" }}>
                          {notif.time}
                        </div>
                      </div>
                      {notif.unread && (
                        <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#7c3aed", alignSelf: "center", flexShrink: 0 }} />
                      )}
                    </div>
                  ))}
                </div>
                
                <button 
                  style={{ 
                    width: "100%", 
                    padding: "0.85rem", 
                    background: "#fdfcff", 
                    color: "#7c3aed", 
                    fontWeight: "600", 
                    textAlign: "center",
                    border: "none",
                    borderTop: "1px solid var(--border)",
                    cursor: "pointer",
                    fontSize: "0.85rem"
                  }}
                  onClick={() => setNotifOpen(false)}
                >
                  Mark all as read
                </button>
              </div>
            ) : null}
          </div>

          <div className="hh-profile-wrapper" ref={menuRef}>
            <button
              type="button"
              className="hh-profile"
              title={email}
              onClick={() => setOpen((v) => !v)}
            >
              <img className="hh-avatar" src={photo} alt={name} />
              <div className="hh-profile-meta">
                <strong>{name}</strong>
                <span>{email}</span>
              </div>
              <CaretDown size={18} weight="bold" color="var(--text-muted)" />
            </button>

            {open ? (
              <div className="hh-profile-menu">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    navigate("/dashboard/settings");
                  }}
                >
                  View profile
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    navigate("/dashboard/settings");
                  }}
                >
                  Account settings
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    navigate("/login");
                  }}
                >
                  Logout
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}

