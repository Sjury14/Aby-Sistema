import React from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "📊" },
  { id: "patients", label: "Pacientes", icon: "👤" },
  { id: "measurements", label: "Mediciones", icon: "📝" },
  { id: "recommendations", label: "Recomendaciones", icon: "🤖" },
  { id: "history", label: "Historial", icon: "📋" },
  { id: "users", label: "Usuarios", icon: "👥" },
];

export default function Sidebar() {
  return (
    <aside className="h-screen sticky top-0 bg-white shadow-2xl border-r border-pink-100">
      <div className="p-6 border-b border-pink-100">
        <h2 className="text-2xl font-bold text-pink-600 mb-3">🌸 pH Tracker</h2>
      </div>
      <ul className="py-4">
        {navItems.map((item) => (
          <li key={item.id}>
            <NavLink
              to={`/${item.id}`}
              className={({ isActive }) =>
                `px-6 py-3 cursor-pointer transition-all flex items-center gap-3 font-semibold text-base border-l-4 ${
                  isActive
                    ? "bg-gradient-to-r from-pink-200 to-transparent text-pink-600 border-l-pink-600"
                    : "text-purple-700 border-l-transparent hover:bg-gradient-to-r hover:from-pink-100 hover:to-transparent"
                }`
              }
            >
              <span className="text-xl">{item.icon}</span>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
}