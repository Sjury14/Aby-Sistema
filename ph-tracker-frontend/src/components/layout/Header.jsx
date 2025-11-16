import React from "react";

const Header = ({ user }) => {
  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-pink-600">🌸 pH Tracker</h1>
      <div className="flex items-center">
        <span className="text-purple-700 font-semibold mr-4">{user.name}</span>
        <span className="bg-pink-600 text-white px-2 py-1 rounded-full text-sm">
          {user.role === "admin" ? "Administrador" : "Usuario"}
        </span>
      </div>
    </header>
  );
};

export default Header;