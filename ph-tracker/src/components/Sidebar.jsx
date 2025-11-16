import React from "react";

const Sidebar = ({ user, navItems, currentSection, onSelect }) => {
  return (
    <div className="flex flex-col h-full w-full">
      <div className="p-6 border-b border-pink-100">
        <h2 className="text-2xl font-bold text-pink-600 mb-3">🌸 pH Tracker</h2>
        <div className="bg-gradient-to-r from-pink-100 to-pink-200 p-3 rounded-xl">
          <strong className="text-pink-600 block mb-1 text-xs">
            {user.email}
          </strong>
          <span className="bg-pink-600 text-white px-2 py-0.5 rounded-full text-[11px] font-bold inline-block">
            {user.role === "admin" ? "Administrador" : "Usuario"}
          </span>
        </div>
      </div>

      <ul className="py-4 flex-1 overflow-y-auto">
        {navItems.map((item) => (
          <li
            key={item.id}
            onClick={() => onSelect(item.id)}
            className={`px-6 py-3 cursor-pointer transition-all flex items-center gap-3 font-semibold text-base border-l-4 ${
              currentSection === item.id
                ? "bg-gradient-to-r from-pink-200 to-transparent text-pink-600 border-l-pink-600"
                : "text-purple-700 border-l-transparent hover:bg-gradient-to-r hover:from-pink-100 hover:to-transparent"
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            {item.label}
          </li>
        ))}
      </ul>

      <div className="px-6 pb-6">
        <button className="w-full py-2 bg-gradient-to-r from-pink-600 to-pink-100 text-white rounded-xl font-bold hover:shadow-lg transition-all">
          🚪 Cerrar Sesión
        </button>
      </div>
    </div>
  );
};

export default Sidebar;