import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  House,
  ClipboardText,
  Handshake,
  PaperPlaneTilt,
  PlusCircle,
  GearSix,
  SignOut,
} from "phosphor-react";

import logo from "../../assets/logo1.png";

const navItems = [
  { to: "/dashboard", label: "Feed", icon: House },
  { to: "/dashboard/my-tasks", label: "My Tasks", icon: ClipboardText },
  { to: "/dashboard/requests", label: "Requests", icon: Handshake, pill: "3" },
  { to: "/dashboard/my-requests", label: "My Requests", icon: PaperPlaneTilt },
  { to: "/dashboard/add-task", label: "Add Task", icon: PlusCircle },
  { to: "/dashboard/settings", label: "Settings", icon: GearSix },
];

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <aside className={`hh-sidebar ${isOpen ? "open" : ""}`}>
      <NavLink to="/dashboard" className="hh-brand" onClick={onClose}>
        <img src={logo} alt="Hire Helper" />
        <div className="hh-brand-title">
          <strong>Hire Helper</strong>
          <span>Modern task hiring</span>
        </div>
      </NavLink>

      <nav className="hh-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `hh-nav-link ${isActive ? "active" : ""}`
              }
              onClick={onClose}
              end={item.to === "/dashboard"}
            >
              <span className="hh-nav-left">
                <Icon size={20} weight="duotone" />
                {item.label}
              </span>
              {item.pill ? <span className="hh-pill">{item.pill}</span> : null}
            </NavLink>
          );
        })}

        <div className="hh-nav-section">
          <button
            type="button"
            className="hh-nav-btn"
            onClick={() => {
              onClose?.();
              handleLogout();
            }}
          >
            <span className="hh-nav-left">
              <SignOut size={20} weight="duotone" />
              Logout
            </span>
          </button>
        </div>
      </nav>
    </aside>
  );
}

