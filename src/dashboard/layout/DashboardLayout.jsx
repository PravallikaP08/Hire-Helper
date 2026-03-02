import React, { useEffect, useMemo, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

import "../dashboard.css";
import Sidebar from "../components/Sidebar";
import TopNav from "../components/TopNav";

function getUserFromStorage() {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function DashboardLayout() {
  const location = useLocation();
  const user = useMemo(() => getUserFromStorage(), []);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="hh-shell">
      {isSidebarOpen ? (
        <div
          className="hh-drawer-overlay"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      ) : null}

      <div className="hh-layout">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <div className="hh-content">
          <TopNav
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            onOpenSidebar={() => setIsSidebarOpen(true)}
          />

          <main className="hh-page">
            <Outlet context={{ searchQuery, setSearchQuery }} />
          </main>
        </div>
      </div>
    </div>
  );
}

