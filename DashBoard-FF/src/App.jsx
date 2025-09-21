import React, { useState, useEffect } from "react";
import Sidebar from "./layout/Sidebar.jsx";
import Navbar from "./layout/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Kanban from "./pages/Kanban.jsx";
import Cashier from "./pages/Cashier.jsx";
import Categories from "./pages/Categories.jsx";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState("home");

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    root.classList.remove("dark");
    body.classList.remove("dark");
    root.style.colorScheme = "light";
    localStorage.setItem("theme", "light");
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-800">
      <Sidebar
        open={sidebarOpen}
        activeKey={activePage}
        onSelect={(key) => setActivePage(key)}
      />
      <div className="flex-1 p-6">
        <Navbar />
        {activePage === "home" && <Dashboard />}
        {activePage === "tasks" && <Kanban />}
        {activePage === "cashier" && <Cashier />}
        {activePage === "menu" && <Categories />}
      </div>
    </div>
  );
}
