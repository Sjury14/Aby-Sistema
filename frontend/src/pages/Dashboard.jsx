import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Componentes internos
const MetricCard = ({ title, value, icon, trend }) => (
  <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-4">
      <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center text-2xl">
        {icon}
      </div>
    </div>
    <div className="text-3xl font-bold text-pink-500 mb-2">{value}</div>
    <div className="text-gray-600 font-medium">{title}</div>
    <div className="text-sm text-purple-400 mt-2">{trend}</div>
  </div>
);

const ActivityCard = ({ paciente, area, ph, hora }) => (
  <div className="bg-white rounded-xl p-4 mb-3 hover:bg-pink-50 transition-colors shadow-sm">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
        {area === "cuero_cabelludo" ? "🧴" : "✨"}
      </div>
      <div className="flex-1">
        <div className="text-pink-500 font-medium text-base">{paciente}</div>
        <div className="text-purple-400 text-sm">
          {area === "cuero_cabelludo" ? "Cuero Cabelludo" : "Rostro"} • pH {ph}
        </div>
      </div>
      <div className="text-pink-400 font-medium text-sm whitespace-nowrap">
        {hora}
      </div>
    </div>
  </div>
);

const PacientesSection = () => (
  <div className="bg-white rounded-xl p-8 shadow-sm">
    <h1 className="text-3xl font-bold text-pink-500 mb-4">
      👤 Gestión de Pacientes
    </h1>
    <p className="text-gray-600">Próximamente disponible</p>
  </div>
);

const MedicionesSection = () => (
  <div className="bg-white rounded-xl p-8 shadow-sm">
    <h1 className="text-3xl font-bold text-pink-500 mb-4">
      📝 Registro de Mediciones
    </h1>
    <p className="text-gray-600">Próximamente disponible</p>
  </div>
);

const RecomendacionesSection = () => (
  <div className="bg-white rounded-xl p-8 shadow-sm">
    <h1 className="text-3xl font-bold text-pink-500 mb-4">
      🤖 Recomendaciones con IA
    </h1>
    <p className="text-gray-600">Próximamente disponible</p>
  </div>
);

const HistorialSection = () => (
  <div className="bg-white rounded-xl p-8 shadow-sm">
    <h1 className="text-3xl font-bold text-pink-500 mb-4">📋 Historial</h1>
    <p className="text-gray-600">Próximamente disponible</p>
  </div>
);

const UsuariosSection = () => (
  <div className="bg-white rounded-xl p-8 shadow-sm">
    <h1 className="text-3xl font-bold text-pink-500 mb-4">
      👥 Gestión de Usuarios
    </h1>
    <p className="text-gray-600">Próximamente disponible</p>
  </div>
);

// Datos simulados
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

export default function Dashboard() {
  const [currentSection, setCurrentSection] = useState("dashboard");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Obtener datos del usuario desde sessionStorage
    const userData = sessionStorage.getItem("currentUser");
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem("currentUser");
    navigate("/login", { replace: true });
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-2xl text-pink-600">Cargando...</div>
      </div>
    );
  }

  const mediciones = mockData.mediciones;

  // Calcular estadísticas
  const totalMediciones = mediciones.length;
  const medicionesHoy = mediciones.length;
  const pacientesUnicos = new Set(mediciones.map((m) => m.paciente)).size;
  const promedioPH = (
    mediciones.reduce((sum, m) => sum + m.ph, 0) / mediciones.length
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

  const renderDashboardContent = () => (
    <>
      <div className="bg-white rounded-2xl p-10 shadow-lg border-2 border-pink-100 mb-10">
        <h1 className="text-5xl font-bold text-pink-600 mb-3">📊 Dashboard</h1>
        <p className="text-purple-700 text-lg font-semibold">
          Vista general del sistema de pH
        </p>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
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

      {/* Distribution Chart */}
      <div className="bg-white rounded-2xl p-10 shadow-lg border-2 border-pink-100 mb-10">
        <h3 className="text-3xl font-bold text-pink-600 mb-8">
          📈 Distribución de Mediciones por Área
        </h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-pink-100 to-pink-200 p-8 rounded-2xl text-center border-2 border-pink-200 hover:scale-105 transition-transform">
            <div className="text-5xl font-bold text-pink-600 mb-3">
              {cueroCabelludo}
            </div>
            <div className="text-purple-700 font-bold text-lg">
              🧴 Cuero Cabelludo
            </div>
          </div>
          <div className="bg-gradient-to-r from-pink-100 to-pink-200 p-8 rounded-2xl text-center border-2 border-pink-200 hover:scale-105 transition-transform">
            <div className="text-5xl font-bold text-pink-600 mb-3">
              {rostro}
            </div>
            <div className="text-purple-700 font-bold text-lg">✨ Rostro</div>
          </div>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="bg-white rounded-2xl p-10 shadow-lg border-2 border-pink-100">
        <h3 className="text-3xl font-bold text-pink-600 mb-8">
          🕐 Actividad Reciente
        </h3>
        <div className="space-y-4">
          {mediciones.slice(0, 5).map((activity) => (
            <ActivityCard
              key={activity.id}
              paciente={activity.paciente}
              area={activity.area}
              ph={activity.ph}
              hora={activity.hora}
            />
          ))}
        </div>
      </div>
    </>
  );

  const renderContent = () => {
    switch (currentSection) {
      case "dashboard":
        return renderDashboardContent();
      case "pacientes":
        return <PacientesSection />;
      case "mediciones":
        return <MedicionesSection />;
      case "recomendaciones":
        return <RecomendacionesSection />;
      case "historial":
        return <HistorialSection />;
      case "usuarios":
        return <UsuariosSection />;
      default:
        return renderDashboardContent();
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-pink-50 to-white">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-sm fixed h-screen border-r border-pink-100">
        <div className="p-6">
          <h2 className="text-2xl text-pink-500 font-bold mb-6 flex items-center gap-2">
            <span className="text-3xl">🌸</span> pH Tracker
          </h2>
          <div className="bg-pink-50 rounded-xl p-4">
            <div className="text-pink-500 text-sm mb-2">{user.email}</div>
            <div className="bg-pink-500 text-white px-3 py-1 rounded-full text-xs font-medium inline-block">
              {user.role === "admin" ? "Administrador" : "Usuario"}
            </div>
          </div>
        </div>

        <nav className="p-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentSection(item.id)}
              className={`w-full text-left px-4 py-3 rounded-lg mb-2 transition-all flex items-center gap-3 ${
                currentSection === item.id
                  ? "bg-pink-100 text-pink-500 font-medium"
                  : "text-gray-600 hover:bg-pink-50"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <button
            onClick={handleLogout}
            className="w-full p-3 bg-pink-500 text-white rounded-lg text-sm font-medium hover:bg-pink-600 transition-colors flex items-center justify-center gap-2"
          >
            <span className="text-lg">🚪</span> Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 p-6">
        <div className="max-w-5xl mx-auto">
          {currentSection === "dashboard" ? (
            <>
              {/* Header */}
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-pink-500 mb-2">
                  📊 Dashboard
                </h1>
                <p className="text-gray-600">Vista general del sistema de pH</p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-4 gap-4 mb-8">
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-gray-500 text-sm mb-3">
                    Mediciones Totales
                  </h3>
                  <div className="text-3xl font-bold text-pink-500 mb-1">
                    {totalMediciones}
                  </div>
                  <div className="text-purple-400 text-sm">
                    {medicionesHoy} mediciones hoy
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-gray-500 text-sm mb-3">
                    Pacientes Únicos
                  </h3>
                  <div className="text-3xl font-bold text-pink-500 mb-1">
                    {pacientesUnicos}
                  </div>
                  <div className="text-purple-400 text-sm">Sistema activo</div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-gray-500 text-sm mb-3">pH Promedio</h3>
                  <div className="text-3xl font-bold text-pink-500 mb-1">
                    {promedioPH}
                  </div>
                  <div className="text-purple-400 text-sm">
                    Todas las mediciones
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-gray-500 text-sm mb-3">
                    Mediciones Normales
                  </h3>
                  <div className="text-3xl font-bold text-pink-500 mb-1">
                    {equilibradas}
                  </div>
                  <div className="text-purple-400 text-sm">pH equilibrado</div>
                </div>
              </div>

              {/* Distribución de Mediciones */}
              <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
                <h2 className="text-xl font-bold text-pink-500 mb-6">
                  📈 Distribución de Mediciones por Área
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-6 bg-pink-50 rounded-xl">
                    <div className="text-3xl font-bold text-pink-500 mb-2">
                      {cueroCabelludo}
                    </div>
                    <div className="text-gray-600">🧴 Cuero Cabelludo</div>
                  </div>
                  <div className="text-center p-6 bg-pink-50 rounded-xl">
                    <div className="text-3xl font-bold text-pink-500 mb-2">
                      {rostro}
                    </div>
                    <div className="text-gray-600">✨ Rostro</div>
                  </div>
                </div>
              </div>

              {/* Actividad Reciente */}
              <div className="bg-pink-50 rounded-xl p-6">
                <h2 className="text-xl font-bold text-pink-500 mb-6">
                  ⏰ Actividad Reciente
                </h2>
                <div className="space-y-3">
                  {mediciones.map((activity) => (
                    <div
                      key={activity.id}
                      className="bg-white rounded-xl p-4 flex items-center gap-3"
                    >
                      <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center text-xl">
                        {activity.area === "cuero_cabelludo" ? "🧴" : "✨"}
                      </div>
                      <div className="flex-1">
                        <div className="text-pink-500 font-medium">
                          {activity.paciente}
                        </div>
                        <div className="text-purple-400 text-sm">
                          {activity.area === "cuero_cabelludo"
                            ? "Cuero Cabelludo"
                            : "Rostro"}{" "}
                          • pH {activity.ph}
                        </div>
                      </div>
                      <div className="text-pink-400 text-sm">
                        {activity.hora}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h1 className="text-3xl font-bold text-pink-500 mb-4">
                {navItems.find((item) => item.id === currentSection)?.icon}{" "}
                {navItems.find((item) => item.id === currentSection)?.label}
              </h1>
              <p className="text-gray-600">
                Esta sección estará disponible próximamente
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
