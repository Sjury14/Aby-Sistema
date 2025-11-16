import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import ActivityCard from "../components/ActivityCard";
import PlaceholderSection from "../components/PlaceholderSection";

export default function Dashboard() {
  const [currentSection, setCurrentSection] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [mediciones, setMediciones] = useState(() => {
    try {
      const saved = localStorage.getItem("mediciones");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("mediciones", JSON.stringify(mediciones));
  }, [mediciones]);

  const {
    totalMediciones,
    pacientesUnicos,
    promedioPH,
    equilibradas,
    cueroCabelludo,
    rostro,
    medicionesHoy,
    recientes,
  } = useMemo(() => {
    const total = mediciones.length;
    const unique = new Set(mediciones.map((m) => m.paciente)).size;

    const avg =
      total > 0
        ? (
            mediciones.reduce((s, m) => s + Number(m.ph || 0), 0) / total
          ).toFixed(2)
        : "—";

    const eq = mediciones.filter((m) => {
      const ph = Number(m.ph);
      return m.area === "cuero_cabelludo"
        ? ph >= 4.5 && ph <= 5.5
        : ph >= 4.7 && ph <= 5.75;
    }).length;

    const cc = mediciones.filter((m) => m.area === "cuero_cabelludo").length;
    const ro = mediciones.filter((m) => m.area === "rostro").length;

    const today = new Date();
    const hoy = mediciones.filter((m) => {
      const d = new Date(m.fecha);
      return (
        d.getFullYear() === today.getFullYear() &&
        d.getMonth() === today.getMonth() &&
        d.getDate() === today.getDate()
      );
    }).length;

    const last5 = [...mediciones].slice(-5).reverse();

    return {
      totalMediciones: total,
      pacientesUnicos: unique,
      promedioPH: avg,
      equilibradas: eq,
      cueroCabelludo: cc,
      rostro: ro,
      medicionesHoy: hoy,
      recientes: last5,
    };
  }, [mediciones]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-cyan-200">
      <div className="flex">
        <aside className="hidden lg:flex lg:flex-col lg:w-72 h-screen sticky top-0 bg-white shadow-xl border-r border-pink-100">
          <Sidebar
            currentSection={currentSection}
            onSelect={setCurrentSection}
          />
        </aside>

        <main className="flex-1 p-3 sm:p-4 md:p-6 lg:p-8">
          {currentSection === "dashboard" && (
            <div className="space-y-4 sm:space-y-5">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-pink-600 mb-1">
                📊 Dashboard
              </h1>
              <p className="text-purple-700 text-xs sm:text-sm font-semibold">
                Vista general del sistema de pH
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <StatCard title="Total Mediciones" value={totalMediciones} />
                <StatCard title="Pacientes Únicos" value={pacientesUnicos} />
                <StatCard title="pH Promedio" value={promedioPH} />
                <StatCard title="Mediciones Normales" value={equilibradas} />
                <StatCard title="Cuero Cabelludo" value={cueroCabelludo} />
                <StatCard title="Rostro" value={rostro} />
              </div>

              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-pink-100">
                <h3 className="text-pink-600 font-bold text-sm sm:text-base md:text-lg mb-3">
                  🕐 Actividad Reciente
                </h3>
                {recientes.length === 0 ? (
                  <div className="text-xs sm:text-sm text-purple-700">
                    Aún no hay mediciones. Agrega algunas.
                  </div>
                ) : (
                  <div className="space-y-2 sm:space-y-3">
                    {recientes.map((a) => (
                      <ActivityCard
                        key={a.id}
                        paciente={a.paciente}
                        area={a.area}
                        ph={a.ph}
                        hora={a.hora}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {currentSection === "mediciones" && (
            <PlaceholderSection
              icon="📝"
              title="Registro de Mediciones"
              description="Ingresa nuevas mediciones de pH"
            />
          )}
          {currentSection === "pacientes" && (
            <PlaceholderSection
              icon="👤"
              title="Gestión de Pacientes"
              description="Administra la información de tus pacientes"
            />
          )}
          {currentSection === "recomendaciones" && (
            <PlaceholderSection
              icon="🤖"
              title="Recomendaciones con IA"
              description="Recomendaciones personalizadas de ingredientes"
            />
          )}
          {currentSection === "historial" && (
            <PlaceholderSection
              icon="📋"
              title="Historial de Mediciones"
              description="Consulta todas las mediciones registradas"
            />
          )}
          {currentSection === "usuarios" && (
            <PlaceholderSection
              icon="👥"
              title="Gestión de Usuarios"
              description="Administra los usuarios del sistema"
            />
          )}
        </main>
      </div>
    </div>
  );
}