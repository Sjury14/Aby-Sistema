import React, { useState } from "react";

export default function UserForm({ onSubmit }) {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    role: "user",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(userData);
    setUserData({ name: "", email: "", role: "user" }); // Reset form after submission
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100">
      <h1 className="text-2xl font-bold text-pink-600 mb-4">👥 Crear Usuario</h1>
      <div className="mb-4">
        <label className="block text-sm font-semibold text-purple-700 mb-1" htmlFor="name">
          Nombre
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={userData.name}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-semibold text-purple-700 mb-1" htmlFor="email">
          Correo Electrónico
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={userData.email}
          onChange={handleChange}
          required
          className="w-full p-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-semibold text-purple-700 mb-1" htmlFor="role">
          Rol
        </label>
        <select
          id="role"
          name="role"
          value={userData.role}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded-lg"
        >
          <option value="user">Usuario</option>
          <option value="admin">Administrador</option>
        </select>
      </div>
      <button
        type="submit"
        className="w-full py-2 bg-gradient-to-r from-pink-600 to-pink-100 text-white rounded-xl font-bold hover:shadow-lg transition-all"
      >
        Crear Usuario
      </button>
    </form>
  );
}