import React, { useState } from "react";

export default function Usuarios() {
  const [users] = useState([
    {
      id: 1,
      nombre: "Administrador",
      email: "admin@phtracker.com",
      rol: "admin",
      estado: "Activo",
    },
    {
      id: 2,
      nombre: "Dermatólogo",
      email: "dermatolog@phtracker.com",
      rol: "doctor",
      estado: "Activo",
    },
    {
      id: 3,
      nombre: "Técnico",
      email: "tecnico@phtracker.com",
      rol: "tech",
      estado: "Inactivo",
    },
  ]);

  const getRoleBadge = (rol) => {
    const badges = {
      admin: "👑 Administrador",
      doctor: "🩺 Dermatólogo",
      tech: "🔧 Técnico",
    };
    return badges[rol] || rol;
  };

  const getStatusColor = (status) => {
    return status === "Activo"
      ? "bg-green-100 text-green-700"
      : "bg-gray-100 text-gray-700";
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 shadow-lg border-2 border-pink-100">
        <h1 className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 mb-2">
          👥 Gestión de Usuarios
        </h1>
        <p className="text-purple-600 text-lg font-semibold">
          Administra los usuarios del sistema
        </p>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-pink-100">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-pink-200">
                <th className="px-4 py-3 text-left font-bold text-purple-700">
                  Nombre
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-700">
                  Email
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-700">
                  Rol
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-700">
                  Estado
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-700">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-pink-100 hover:bg-pink-50 transition-all"
                >
                  <td className="px-4 py-3 font-semibold text-pink-700">
                    {user.nombre}
                  </td>
                  <td className="px-4 py-3 text-purple-600">{user.email}</td>
                  <td className="px-4 py-3 text-purple-600 font-semibold">
                    {getRoleBadge(user.rol)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(
                        user.estado
                      )}`}
                    >
                      {user.estado}
                    </span>
                  </td>
                  <td className="px-4 py-3 flex gap-2">
                    <button
                      disabled
                      className="px-3 py-1 rounded-lg bg-pink-100 text-pink-700 text-xs font-bold cursor-not-allowed opacity-50"
                      title="Próximamente"
                    >
                      👁️ Ver
                    </button>
                    <button
                      disabled
                      className="px-3 py-1 rounded-lg bg-pink-100 text-pink-700 text-xs font-bold cursor-not-allowed opacity-50"
                      title="Próximamente"
                    >
                      ✏️ Editar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 text-sm text-purple-600 font-semibold">
          Total de usuarios: {users.length}
        </div>
      </div>
    </div>
  );
}
