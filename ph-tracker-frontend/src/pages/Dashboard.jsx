import React, { useState } from "react";
import MetricCard from "../components/cards/MetricCard";
import ActivityCard from "../components/cards/ActivityCard";

export default function Dashboard() {
  const [currentSection, setCurrentSection] = useState("dashboard");
  const [user] = useState({
    email: "admin@phtracker.com",
    role: "admin",
    name: "Administrador",
  });

  const mockData = {
    mediciones: [
      {
        id: 1,
        paciente: "María García",
        area: "cuero_cabelludo",
        ph: 5.2,
        fecha: "15 de octubre",
        hora: "10:30",
      },
      {
        id: 2,
        paciente: "María García",
        area: "rostro",
        ph: 5.1,
        fecha: "15 de octubre",
        hora: "10:45",
      },
      {
        id: 3,
        paciente: "Juan López",
        area: "cuero_cabelludo",
        ph: 6.2,
        fecha: "15 de octubre",
        hora: "11:20",
      },
      {
        id: 4,
        paciente: "Juan López",
        area: "rostro",
        ph: 4.8,
        fecha: "15 de octubre",
        hora: "11:35",
      },
      {
        id: 5,
        paciente: "Laura Martínez",
        area: "cuero_cabelludo",
        ph: 4.9,
        fecha: "15 de octubre",
        hora: "14:15",
      },
    ],
  };

  const mediciones = mockData.mediciones;
  const totalMediciones = mediciones.length;
  const medicionesHoy = mediciones.length;
  const pacientesUnicos = new Set(mediciones.map((m) => m.paciente)).size;
  const promedioPH = (
    mediciones.reduce((s, m) => s + m.ph, 0) / mediciones.length
  ).toFixed(2);

  const equilibradas = mediciones.filter((m) => {
    if (m.area === "cuero_cabelludo") return m.ph >= 4.5 && m.ph <= 5.5;
    else return m.ph >= 4.7 && m.ph <= 5.75;
  }).length;

  const cueroCabelludo = mediciones.filter(
    (m) => m.area === "cuero_cabelludo"
  ).length;
  const rostro = mediciones.filter((m) => m.area === "rostro").length;

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "pacientes", label: "Pacientes", icon: "👤" },
    { id: "mediciones", label: "Mediciones", icon: "📝" },
    { id: "recomendaciones", label: "Recomendaciones", icon: "🤖" },
    { id: "historial", label: "Historial", icon: "📋" },
    ...(user.role === "admin"
      ? [{ id: "usuarios", label: "Usuarios", icon: "👥" }]
      : []),
  ];

  return (
    <div className="fixed inset-0 overflow-y-auto bg-gradient-to-br from-pink-200 via-purple-200 to-cyan-200">
      <div className="min-h-full grid grid-cols-[18rem_1fr]">
        <aside className="h-screen sticky top-0 bg-white shadow-2xl border-r border-pink-100">
          <div className="p-6 border-b border-pink-100">
            <h2 className="text-2xl font-bold text-pink-600 mb-3">
              🌸 pH Tracker
            </h2>
            <div className="bg-gradient-to-r from-pink-100 to-pink-200 p-3 rounded-xl">
              <strong className="text-pink-600 block mb-1 text-xs">
                {user.email}
              </strong>
              <span className="bg-pink-600 text-white px-2 py-0.5 rounded-full text-[11px] font-bold inline-block">
                {user.role === "admin" ? "Administrador" : "Usuario"}
              </span>
            </div>
          </div>

          <ul className="py-4">
            {navItems.map((item) => (
              <li
                key={item.id}
                onClick={() => setCurrentSection(item.id)}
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
        </aside>

        <main className="p-6 lg:p-10">
          {currentSection === "dashboard" && (
            <>
              <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border border-pink-100 mb-6 lg:mb-8">
                <div className="flex items-center gap-3 text-pink-600 text-xl font-bold mb-1">
                  <span>📊</span> <h1>Dashboard</h1>
                </div>
                <p className="text-purple-700 text-sm font-semibold">
                  Vista general del sistema de pH
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
                <MetricCard
                  title="Mediciones Totales"
                  value={totalMediciones}
                  icon="📊"
                  trend={`${medicionesHoy} mediciones hoy`}
                />
                <MetricCard
                  title="Pacientes Únicos"
                  value={pacientesUnicos}
                  icon="👥"
                  trend="Sistema activo"
                />
                <MetricCard
                  title="pH Promedio"
                  value={promedioPH}
                  icon="⚗️"
                  trend="Todas las mediciones"
                />
                <MetricCard
                  title="Mediciones Normales"
                  value={equilibradas}
                  icon="✅"
                  trend="pH equilibrado"
                />
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100 mb-8">
                <h3 className="text-pink-600 font-bold text-lg mb-4">
                  📈 Distribución de Mediciones por Área
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-r from-pink-100 to-pink-200 p-6 rounded-xl text-center border border-pink-200">
                    <div className="text-4xl font-bold text-pink-600 mb-1">
                      {cueroCabelludo}
                    </div>
                    <div className="text-purple-700 font-bold text-sm">
                      🧴 Cuero Cabelludo
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-pink-100 to-pink-200 p-6 rounded-xl text-center border border-pink-200">
                    <div className="text-4xl font-bold text-pink-600 mb-1">
                      {rostro}
                    </div>
                    <div className="text-purple-700 font-bold text-sm">
                      ✨ Rostro
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100">
                <h3 className="text-pink-600 font-bold text-lg mb-4">
                  🕐 Actividad Reciente
                </h3>
                <div className="space-y-3">
                  {mediciones.slice(0, 5).map((a) => (
                    <ActivityCard
                      key={a.id}
                      paciente={a.paciente}
                      area={a.area}
                      ph={a.ph}
                      hora={a.hora}
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {currentSection === "pacientes" && (
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100">
              <h1 className="text-2xl font-bold text-pink-600 mb-2">
                👤 Gestión de Pacientes
              </h1>
              <p className="text-purple-700 text-sm font-semibold mb-6">
                Administra la información de tus pacientes
              </p>
              <div className="text-center py-16 text-purple-700">
                <div className="text-5xl mb-3">📋</div>
                <p className="text-xl font-bold">
                  Sección de Pacientes - Contenido próximamente
                </p>
              </div>
            </div>
          )}

          {currentSection === "mediciones" && (
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100">
              <h1 className="text-2xl font-bold text-pink-600 mb-2">
                📝 Registro de Mediciones
              </h1>
              <p className="text-purple-700 text-sm font-semibold mb-6">
                Registra los niveles de pH
              </p>
              <div className="text-center py-16 text-purple-700">
                <div className="text-5xl mb-3">📊</div>
                <p className="text-xl font-bold">
                  Sección de Mediciones - Contenido próximamente
                </p>
              </div>
            </div>
          )}

          {currentSection === "recomendaciones" && (
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100">
              <h1 className="text-2xl font-bold text-pink-600 mb-2">
                🤖 Recomendaciones con IA
              </h1>
              <p className="text-purple-700 text-sm font-semibold mb-6">
                Recomendaciones personalizadas de ingredientes
              </p>
              <div className="text-center py-16 text-purple-700">
                <div className="text-5xl mb-3">✨</div>
                <p className="text-xl font-bold">
                  Sección de Recomendaciones - Contenido próximamente
                </p>
              </div>
            </div>
          )}

          {currentSection === "historial" && (
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100">
              <h1 className="text-2xl font-bold text-pink-600 mb-2">
                📋 Historial de Mediciones
              </h1>
              <p className="text-purple-700 text-sm font-semibold mb-6">
                Consulta todas las mediciones registradas
              </p>
              <div className="text-center py-16 text-purple-700">
                <div className="text-5xl mb-3">📜</div>
                <p className="text-xl font-bold">
                  Sección de Historial - Contenido próximamente
                </p>
              </div>
            </div>
          )}

          {currentSection === "usuarios" && (
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100">
              <h1 className="text-2xl font-bold text-pink-600 mb-2">
                👥 Gestión de Usuarios
              </h1>
              <p className="text-purple-700 text-sm font-semibold mb-6">
                Administra los usuarios del sistema (Solo Administradores)
              </p>
              <div className="text-center py-16 text-purple-700">
                <div className="text-5xl mb-3">🔑</div>
                <p className="text-xl font-bold">
                  Sección de Usuarios - Contenido próximamente
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}