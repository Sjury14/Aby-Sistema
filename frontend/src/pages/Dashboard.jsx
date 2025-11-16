import React, { useEffect, useMemo, useState } from "react";
import Usuarios from "./Usuarios";

export default function Dashboard() {
  const [currentSection, setCurrentSection] = useState("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const [user] = useState({
    email: "admin@phtracker.com",
    role: "admin",
    name: "Administrador",
  });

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

  const now = new Date();
  const pad = (n) => n.toString().padStart(2, "0");
  const defaultFecha = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
    now.getDate()
  )}`;
  const defaultHora = `${pad(now.getHours())}:${pad(now.getMinutes())}`;

  const [form, setForm] = useState({
    paciente: "",
    area: "cuero_cabelludo",
    ph: "",
    fecha: defaultFecha,
    hora: defaultHora,
    notas: "",
  });
  const [error, setError] = useState("");

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleAddMedicion = (e) => {
    e.preventDefault();
    setError("");

    const phSanitized = String(form.ph).replace(",", ".");
    const phNum = Number(phSanitized);

    if (!form.paciente.trim())
      return setError("Ingresa el nombre del paciente.");
    if (Number.isNaN(phNum))
      return setError("El pH debe ser numérico (ej. 5.3 o 5,3).");
    if (phNum < 0 || phNum > 14)
      return setError("El pH debe estar entre 0 y 14.");

    const newItem = {
      id: mediciones.length ? Math.max(...mediciones.map((m) => m.id)) + 1 : 1,
      paciente: form.paciente.trim(),
      area: form.area,
      ph: phNum,
      fecha: form.fecha,
      hora: form.hora,
      notas: form.notas || "",
    };

    setMediciones((arr) => [...arr, newItem]);
    setForm((f) => ({ ...f, paciente: "", ph: "", notas: "" }));
    setSuccessMessage("✅ Medición guardada exitosamente");
    setTimeout(() => setSuccessMessage(""), 3000);
    setCurrentSection("dashboard");
    setShowAddModal(false);
  };

  const deleteMedicion = (id) => {
    setMediciones((arr) => arr.filter((m) => m.id !== id));
  };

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

  const ActivityCard = ({ paciente, area, ph, hora }) => (
    <div className="bg-gradient-to-r from-pink-50 to-pink-100 rounded-xl p-3 border-l-4 border-pink-500 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-base flex-shrink-0 shadow-sm">
          {area === "cuero_cabelludo" ? "🧴" : "✨"}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-pink-700 font-bold text-sm truncate">
            {paciente}
          </div>
          <div className="text-purple-600 text-xs">
            {area === "cuero_cabelludo" ? "Cuero Cabelludo" : "Rostro"} • pH{" "}
            {ph}
          </div>
        </div>
        <div className="text-pink-700 font-semibold text-xs whitespace-nowrap">
          {hora}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Toast de éxito */}
      {successMessage && (
        <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-2xl shadow-lg font-bold text-sm animate-pulse">
          {successMessage}
        </div>
      )}

      {/* Topbar móvil */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 py-3 bg-white shadow-md border-b-2 border-pink-200">
        <button
          className="text-pink-600 text-2xl font-bold"
          onClick={() => setMenuOpen((v) => !v)}
        >
          ☰
        </button>
        <div className="font-bold text-pink-600 text-base">🌸 pH Tracker</div>
        <button
          onClick={() => setShowAddModal(true)}
          className="text-xs text-white bg-gradient-to-r from-pink-500 to-pink-600 px-3 py-2 rounded-lg font-bold shadow-md"
        >
          +Med
        </button>
      </div>

      {/* Sidebar móvil */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-30 lg:hidden"
            onClick={() => setMenuOpen(false)}
          />
          <div className="fixed z-40 inset-y-0 left-0 w-72 bg-gradient-to-b from-pink-200 via-pink-100 to-white shadow-2xl border-r-2 border-pink-200 lg:hidden overflow-y-auto pt-16">
            <Sidebar
              user={user}
              navItems={navItems}
              currentSection={currentSection}
              onSelect={(id) => {
                setCurrentSection(id);
                setMenuOpen(false);
              }}
            />
          </div>
        </>
      )}

      {/* Layout Desktop: Sidebar + Separador + Main */}
      <div className="hidden lg:flex flex-1">
        {/* Sidebar Desktop */}
        <aside className="w-64 h-screen sticky top-0 bg-gradient-to-b from-pink-200 via-pink-100 to-white border-r-2 border-pink-200 shadow-xl overflow-y-auto">
          <Sidebar
            user={user}
            navItems={navItems}
            currentSection={currentSection}
            onSelect={setCurrentSection}
          />
        </aside>

        {/* Separador decorativo */}
        <div className="w-6 flex items-center justify-center">
          <div className="w-1.5 h-5/6 bg-gradient-to-b from-pink-300 via-pink-200 to-purple-200 rounded-full shadow-sm opacity-60" />
        </div>

        {/* Main Content */}
        <main className="flex-1 bg-white p-8 md:p-10 overflow-y-auto">
          <div className="max-w-5xl mx-auto">
            {currentSection === "dashboard" && (
              <div className="space-y-8">
                {/* Header */}
                <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 shadow-lg border-2 border-pink-100">
                  <h1 className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 mb-2">
                    📊 Dashboard
                  </h1>
                  <p className="text-purple-600 text-lg font-semibold">
                    Vista general del sistema de pH Tracker
                  </p>
                </div>

                {/* Metric Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <StatCard
                    title="Mediciones Totales"
                    value={totalMediciones}
                    icon="📊"
                    trend={`${medicionesHoy} mediciones hoy`}
                    color="pink"
                  />
                  <StatCard
                    title="Pacientes Únicos"
                    value={pacientesUnicos}
                    icon="👥"
                    trend="Sistema activo"
                    color="purple"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <StatCard
                    title="pH Promedio"
                    value={promedioPH}
                    icon="⚗️"
                    trend="Todas las mediciones"
                    color="cyan"
                  />
                  <StatCard
                    title="Mediciones Normales"
                    value={equilibradas}
                    icon="✅"
                    trend="pH equilibrado"
                    color="green"
                  />
                </div>

                {/* Distribution Section */}
                <div className="bg-gradient-to-br from-white to-pink-50 rounded-2xl p-8 shadow-lg border-2 border-pink-100">
                  <h2 className="text-3xl font-bold text-pink-600 mb-8">
                    📈 Distribución de Mediciones por Área
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-8 rounded-2xl border-3 border-pink-300 shadow-md hover:shadow-lg transition-all">
                      <div className="text-6xl font-bold text-pink-600 mb-3">
                        {cueroCabelludo}
                      </div>
                      <div className="text-purple-700 font-bold text-xl">
                        🧴 Cuero Cabelludo
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-8 rounded-2xl border-3 border-pink-300 shadow-md hover:shadow-lg transition-all">
                      <div className="text-6xl font-bold text-pink-600 mb-3">
                        {rostro}
                      </div>
                      <div className="text-purple-700 font-bold text-xl">
                        ✨ Rostro
                      </div>
                    </div>
                  </div>
                </div>

                {/* Activity Section */}
                <div className="bg-gradient-to-br from-white to-pink-50 rounded-2xl p-8 shadow-lg border-2 border-pink-100">
                  <h2 className="text-3xl font-bold text-pink-600 mb-6">
                    🕐 Actividad Reciente
                  </h2>
                  {recientes.length === 0 ? (
                    <div className="text-lg text-purple-600 text-center py-8">
                      Aún no hay mediciones. ¡Agrega algunas para comenzar!
                    </div>
                  ) : (
                    <div className="space-y-4">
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
              <div className="bg-gradient-to-br from-white to-pink-50 rounded-2xl p-8 shadow-lg border-2 border-pink-100">
                <h1 className="text-4xl font-bold text-pink-600 mb-2">
                  📝 Registro de Mediciones
                </h1>
                <p className="text-purple-600 text-lg font-semibold mb-8">
                  Ingresa nuevas mediciones de pH
                </p>

                <form
                  onSubmit={handleAddMedicion}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
                >
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-purple-700 mb-3">
                      Paciente
                    </label>
                    <input
                      name="paciente"
                      value={form.paciente}
                      onChange={onChange}
                      autoFocus
                      className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 text-base bg-white"
                      placeholder="Nombre del paciente"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-purple-700 mb-3">
                      Área
                    </label>
                    <select
                      name="area"
                      value={form.area}
                      onChange={onChange}
                      className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 text-base bg-white"
                    >
                      <option value="cuero_cabelludo">Cuero Cabelludo</option>
                      <option value="rostro">Rostro</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-purple-700 mb-3">
                      pH
                    </label>
                    <input
                      name="ph"
                      type="number"
                      step="0.01"
                      min="0"
                      max="14"
                      value={form.ph}
                      onChange={onChange}
                      className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 text-base bg-white"
                      placeholder="5.50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-purple-700 mb-3">
                      Fecha
                    </label>
                    <input
                      name="fecha"
                      type="date"
                      value={form.fecha}
                      onChange={onChange}
                      className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 text-base bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-purple-700 mb-3">
                      Hora
                    </label>
                    <input
                      name="hora"
                      type="time"
                      value={form.hora}
                      onChange={onChange}
                      className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 text-base bg-white"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-purple-700 mb-3">
                      Notas (opcional)
                    </label>
                    <textarea
                      name="notas"
                      value={form.notas}
                      onChange={onChange}
                      maxLength="300"
                      className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 text-base bg-white resize-none"
                      placeholder="Observaciones adicionales..."
                      rows="3"
                    />
                    <p className="text-xs text-purple-600 mt-2 font-semibold">
                      {form.notas.length}/300 caracteres
                    </p>
                  </div>
                  {error && (
                    <div className="md:col-span-2 text-base text-red-600 font-semibold flex items-center gap-2">
                      <span>❌</span> {error}
                    </div>
                  )}
                  <div className="md:col-span-2 flex gap-4">
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-pink-600 text-white font-bold hover:shadow-lg transition-all text-base"
                    >
                      💾 Guardar
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          paciente: "",
                          area: "cuero_cabelludo",
                          ph: "",
                          fecha: defaultFecha,
                          hora: defaultHora,
                          notas: "",
                        })
                      }
                      className="px-6 py-3 rounded-xl bg-pink-200 text-pink-700 font-bold hover:bg-pink-300 transition-all text-base"
                    >
                      🔄 Limpiar
                    </button>
                  </div>
                </form>

                <div className="border-t-2 border-pink-200 pt-8">
                  <h2 className="text-2xl font-bold text-pink-600 mb-6">
                    Últimas mediciones
                  </h2>
                  {mediciones.length === 0 ? (
                    <div className="text-lg text-purple-600 text-center py-8">
                      No hay registros aún.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {[...mediciones]
                        .reverse()
                        .slice(0, 10)
                        .map((m) => (
                          <div
                            key={m.id}
                            className="flex items-center justify-between gap-4 rounded-xl px-6 py-4 bg-gradient-to-r from-pink-50 to-pink-100 border-2 border-pink-200 hover:shadow-md transition-all"
                          >
                            <div className="text-base flex-1">
                              <b className="text-pink-700">{m.paciente}</b> •{" "}
                              <span className="text-purple-600">
                                {m.area === "cuero_cabelludo"
                                  ? "Cuero Cabelludo"
                                  : "Rostro"}
                              </span>{" "}
                              •{" "}
                              <span className="font-semibold text-pink-600">
                                pH {m.ph}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="text-sm text-purple-600 font-semibold whitespace-nowrap">
                                {m.fecha} {m.hora}
                              </div>
                              <button
                                onClick={() => deleteMedicion(m.id)}
                                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 font-bold transition-all text-sm"
                              >
                                ✕ Eliminar
                              </button>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </div>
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
            {currentSection === "usuarios" && <Usuarios />}
          </div>
        </main>
      </div>

      {/* Layout Móvil: solo main sin separador */}
      <main className="lg:hidden flex-1 bg-white p-6 overflow-y-auto mt-14">
        <div className="max-w-4xl mx-auto">
          {currentSection === "dashboard" && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-6 shadow-md border border-pink-100">
                <h1 className="text-3xl font-bold text-pink-600 mb-1">
                  📊 Dashboard
                </h1>
                <p className="text-purple-600 text-sm font-semibold">
                  Sistema de pH Tracker
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <StatCard
                  title="Mediciones Totales"
                  value={totalMediciones}
                  icon="📊"
                  trend={`${medicionesHoy} hoy`}
                  color="pink"
                />
                <StatCard
                  title="Pacientes Únicos"
                  value={pacientesUnicos}
                  icon="👥"
                  trend="Activos"
                  color="purple"
                />
                <StatCard
                  title="pH Promedio"
                  value={promedioPH}
                  icon="⚗️"
                  trend="General"
                  color="cyan"
                />
                <StatCard
                  title="Mediciones Normales"
                  value={equilibradas}
                  icon="✅"
                  trend="Equilibrado"
                  color="green"
                />
              </div>

              <div className="bg-gradient-to-br from-white to-pink-50 rounded-xl p-6 shadow-md border border-pink-100">
                <h2 className="text-2xl font-bold text-pink-600 mb-4">
                  📈 Distribución por Área
                </h2>
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-pink-50 p-6 rounded-xl border-2 border-pink-300">
                    <div className="text-4xl font-bold text-pink-600 mb-2">
                      {cueroCabelludo}
                    </div>
                    <div className="text-purple-700 font-bold">
                      🧴 Cuero Cabelludo
                    </div>
                  </div>
                  <div className="bg-pink-50 p-6 rounded-xl border-2 border-pink-300">
                    <div className="text-4xl font-bold text-pink-600 mb-2">
                      {rostro}
                    </div>
                    <div className="text-purple-700 font-bold">✨ Rostro</div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white to-pink-50 rounded-xl p-6 shadow-md border border-pink-100">
                <h2 className="text-2xl font-bold text-pink-600 mb-4">
                  🕐 Actividad Reciente
                </h2>
                {recientes.length === 0 ? (
                  <div className="text-sm text-purple-600">
                    Sin mediciones aún
                  </div>
                ) : (
                  <div className="space-y-3">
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
            <div className="bg-white rounded-xl p-6 shadow-md border border-pink-100">
              <h1 className="text-2xl font-bold text-pink-600 mb-1">
                📝 Mediciones
              </h1>
              <p className="text-purple-600 text-xs font-semibold mb-6">
                Ingresa nuevas mediciones
              </p>

              <form
                onSubmit={handleAddMedicion}
                className="grid grid-cols-1 gap-4 mb-6"
              >
                <div>
                  <label className="block text-xs font-bold text-purple-700 mb-2">
                    Paciente
                  </label>
                  <input
                    name="paciente"
                    value={form.paciente}
                    onChange={onChange}
                    autoFocus
                    className="w-full rounded-lg border-2 border-pink-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 text-sm"
                    placeholder="Nombre"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-purple-700 mb-2">
                    Área
                  </label>
                  <select
                    name="area"
                    value={form.area}
                    onChange={onChange}
                    className="w-full rounded-lg border-2 border-pink-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 text-sm"
                  >
                    <option value="cuero_cabelludo">Cuero Cabelludo</option>
                    <option value="rostro">Rostro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-purple-700 mb-2">
                    pH
                  </label>
                  <input
                    name="ph"
                    type="number"
                    step="0.01"
                    min="0"
                    max="14"
                    value={form.ph}
                    onChange={onChange}
                    className="w-full rounded-lg border-2 border-pink-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 text-sm"
                    placeholder="5.3"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-purple-700 mb-2">
                    Fecha
                  </label>
                  <input
                    name="fecha"
                    type="date"
                    value={form.fecha}
                    onChange={onChange}
                    className="w-full rounded-lg border-2 border-pink-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-purple-700 mb-2">
                    Hora
                  </label>
                  <input
                    name="hora"
                    type="time"
                    value={form.hora}
                    onChange={onChange}
                    className="w-full rounded-lg border-2 border-pink-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-purple-700 mb-2">
                    Notas
                  </label>
                  <textarea
                    name="notas"
                    value={form.notas}
                    onChange={onChange}
                    maxLength="300"
                    className="w-full rounded-lg border-2 border-pink-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 text-sm resize-none"
                    placeholder="Opcional"
                    rows="2"
                  />
                </div>
                {error && (
                  <div className="text-xs text-red-600 font-semibold">
                    {error}
                  </div>
                )}
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 px-3 py-2 rounded-lg bg-pink-500 text-white font-bold hover:bg-pink-600 transition-all text-xs"
                  >
                    Guardar
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        paciente: "",
                        area: "cuero_cabelludo",
                        ph: "",
                        fecha: defaultFecha,
                        hora: defaultHora,
                        notas: "",
                      })
                    }
                    className="flex-1 px-3 py-2 rounded-lg bg-pink-200 text-pink-700 font-bold hover:bg-pink-300 transition-all text-xs"
                  >
                    Limpiar
                  </button>
                </div>
              </form>

              <div className="border-t border-pink-200 pt-4">
                <h2 className="text-sm font-bold text-pink-600 mb-3">
                  Historial
                </h2>
                {mediciones.length === 0 ? (
                  <div className="text-xs text-purple-600">Sin registros</div>
                ) : (
                  <div className="space-y-2">
                    {[...mediciones]
                      .reverse()
                      .slice(0, 10)
                      .map((m) => (
                        <div
                          key={m.id}
                          className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 bg-pink-50 border border-pink-200 text-[10px]"
                        >
                          <div className="flex-1 min-w-0">
                            <b className="text-pink-700">{m.paciente}</b> •{" "}
                            <span className="text-purple-600">
                              {m.area === "cuero_cabelludo" ? "CC" : "R"}
                            </span>{" "}
                            • pH {m.ph}
                          </div>
                          <button
                            onClick={() => deleteMedicion(m.id)}
                            className="px-2 py-1 rounded bg-red-500 text-white hover:bg-red-600 font-bold text-[9px]"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {currentSection === "pacientes" && (
            <PlaceholderSection
              icon="👤"
              title="Pacientes"
              description="Gestión de pacientes"
            />
          )}
          {currentSection === "recomendaciones" && (
            <PlaceholderSection
              icon="🤖"
              title="Recomendaciones"
              description="IA"
            />
          )}
          {currentSection === "historial" && (
            <PlaceholderSection
              icon="📋"
              title="Historial"
              description="Ver historial"
            />
          )}
          {currentSection === "usuarios" && <Usuarios />}
        </div>
      </main>

      {/* Botón flotante */}
      <button
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-8 right-8 z-40 w-16 h-16 rounded-full shadow-2xl bg-gradient-to-br from-pink-500 to-pink-600 text-white font-bold hover:shadow-3xl hover:scale-110 transition-all flex items-center justify-center text-3xl"
      >
        ➕
      </button>

      {/* Modal mejorado */}
      {showAddModal && (
        <>
          <div
            className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
            onClick={() => setShowAddModal(false)}
            role="presentation"
          />
          <div className="fixed z-50 inset-0 grid place-items-center p-4">
            <div
              className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border-2 border-pink-200 p-8 max-h-[90vh] overflow-y-auto"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3
                  id="modal-title"
                  className="text-3xl font-bold text-pink-600"
                >
                  ➕ Agregar medición
                </h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-pink-100 rounded-lg text-pink-600 text-2xl font-bold transition-all"
                  aria-label="Cerrar modal"
                >
                  ✕
                </button>
              </div>

              {/* Formulario */}
              <form
                onSubmit={handleAddMedicion}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6"
              >
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-purple-700 mb-2">
                    Paciente
                  </label>
                  <input
                    name="paciente"
                    value={form.paciente}
                    onChange={onChange}
                    autoFocus
                    className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 text-base bg-white"
                    placeholder="Ej. Juan Pérez"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-purple-700 mb-2">
                    Área
                  </label>
                  <select
                    name="area"
                    value={form.area}
                    onChange={onChange}
                    className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 text-base bg-white"
                  >
                    <option value="cuero_cabelludo">🧴 Cuero Cabelludo</option>
                    <option value="rostro">✨ Rostro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-purple-700 mb-2">
                    pH
                  </label>
                  <input
                    name="ph"
                    type="number"
                    step="0.01"
                    min="0"
                    max="14"
                    value={form.ph}
                    onChange={onChange}
                    className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 text-base bg-white"
                    placeholder="5.50"
                  />
                  <p className="text-xs text-cyan-600 font-semibold mt-1">
                    ℹ️ Rango válido: 0–14
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-bold text-purple-700 mb-2">
                    Fecha
                  </label>
                  <input
                    name="fecha"
                    type="date"
                    value={form.fecha}
                    onChange={onChange}
                    className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 text-base bg-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-purple-700 mb-2">
                    Hora
                  </label>
                  <input
                    name="hora"
                    type="time"
                    value={form.hora}
                    onChange={onChange}
                    className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 text-base bg-white"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-purple-700 mb-2">
                    Notas (opcional)
                  </label>
                  <textarea
                    name="notas"
                    value={form.notas}
                    onChange={onChange}
                    maxLength="300"
                    className="w-full rounded-xl border-2 border-pink-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 text-base bg-white resize-none"
                    placeholder="Observaciones adicionales..."
                    rows="3"
                  />
                  <p className="text-xs text-purple-600 mt-2 font-semibold">
                    {form.notas.length}/300 caracteres
                  </p>
                </div>

                {error && (
                  <div className="md:col-span-2 text-base text-red-600 font-semibold flex items-center gap-2">
                    <span>❌</span> {error}
                  </div>
                )}
              </form>

              {/* Botonera */}
              <div className="flex gap-4 justify-end border-t-2 border-pink-200 pt-6">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-6 py-3 rounded-2xl bg-pink-100 text-pink-700 font-bold hover:bg-pink-200 transition-all text-base"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleAddMedicion}
                  disabled={!form.paciente.trim() || !form.ph || error}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-pink-600 text-white font-bold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all text-base"
                >
                  💾 Guardar
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* Componentes reutilizables */
function StatCard({ title, value, icon, trend, color }) {
  const colorClasses = {
    pink: "from-pink-50 to-pink-100 border-pink-200",
    purple: "from-purple-50 to-purple-100 border-purple-200",
    cyan: "from-cyan-50 to-cyan-100 border-cyan-200",
    green: "from-green-50 to-green-100 border-green-200",
  };

  return (
    <div
      className={`bg-gradient-to-br ${colorClasses[color]} rounded-2xl p-8 border-2 shadow-lg hover:shadow-xl transition-all`}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="text-5xl lg:text-6xl font-bold text-pink-600 mb-2">
            {value}
          </div>
          <div className="text-purple-700 text-xl font-bold">{title}</div>
        </div>
        <div className="text-5xl">{icon}</div>
      </div>
      <div className="text-cyan-600 font-bold text-base">{trend}</div>
    </div>
  );
}

function Sidebar({ user, navItems, currentSection, onSelect }) {
  return (
    <div className="flex flex-col h-full w-full">
      {/* Logo y Usuario */}
      <div className="p-4 border-b-2 border-pink-200">
        <h2 className="text-lg font-bold text-pink-600 mb-3">🌸 pH Tracker</h2>
        <div className="bg-white p-3 rounded-lg border-2 border-pink-200 shadow-sm">
          <strong className="text-pink-600 block mb-1 text-xs">
            {user.email}
          </strong>
          <span className="bg-gradient-to-r from-pink-500 to-pink-600 text-white px-2 py-1 rounded-full text-[10px] font-bold inline-block">
            {user.role === "admin" ? "👑 Admin" : "👤 Usuario"}
          </span>
        </div>
      </div>

      {/* Menú principal */}
      <ul className="flex-1 overflow-y-auto space-y-1 px-3 py-4">
        {navItems.map((item) => (
          <li
            key={item.id}
            onClick={() => onSelect(item.id)}
            className={`px-3 py-2.5 cursor-pointer transition-all flex items-center gap-3 font-semibold text-sm rounded-lg border-l-4 ${
              currentSection === item.id
                ? "bg-white text-pink-600 border-l-pink-600 shadow-md"
                : "text-purple-700 border-l-transparent hover:bg-pink-100/50"
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            {item.label}
          </li>
        ))}
      </ul>

      {/* Botón Cerrar Sesión */}
      <div className="mt-auto mb-6 px-3">
        <button className="w-full bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white font-semibold py-3 px-4 rounded-xl shadow-md hover:from-pink-600 hover:to-fuchsia-700 hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95">
          <span className="text-lg">🚪</span>
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
}

function PlaceholderSection({ icon, title, description }) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-pink-100 max-w-4xl">
      <h1 className="text-4xl font-bold text-pink-600 mb-2">
        {icon} {title}
      </h1>
      <p className="text-purple-600 text-lg font-semibold mb-8">
        {description}
      </p>
      <div className="text-center py-24 text-purple-600">
        <div className="text-7xl mb-4">{icon}</div>
        <p className="text-2xl font-bold">Sección próximamente</p>
      </div>
    </div>
  );
}
