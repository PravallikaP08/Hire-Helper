import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MagnifyingGlass, Bell, List, CaretDown } from "phosphor-react";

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
  const photo = user?.photo || "https://i.pravatar.cc/120?img=68";

  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e) => {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target)) {
        setOpen(false);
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
          <button
            type="button"
            className="hh-icon-btn hh-notif"
            aria-label="Notifications"
            title="Notifications"
          >
            <Bell size={20} weight="duotone" />
            <span className="hh-dot" />
          </button>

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

