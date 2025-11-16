import React, { useState, useMemo } from "react";

const getPatients = () => {
  const saved = localStorage.getItem("phtracker_patients");
  return saved ? JSON.parse(saved) : [];
};

export default function Historial() {
  const [mediciones] = useState([
    // ...mock de mediciones...
  ]);
  const [filterPaciente, setFilterPaciente] = useState("");
  const [patients] = useState(getPatients());
  const [filterArea, setFilterArea] = useState("");
  const [filterFromDate, setFilterFromDate] = useState("");
  const [filterToDate, setFilterToDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  const filtered = useMemo(() => {
    return mediciones.filter((m) => {
      const matchPaciente = m.paciente
        .toLowerCase()
        .includes(filterPaciente.toLowerCase());
      const matchArea = !filterArea || m.area === filterArea;
      const matchFromDate = !filterFromDate || m.fecha >= filterFromDate;
      const matchToDate = !filterToDate || m.fecha <= filterToDate;
      return matchPaciente && matchArea && matchFromDate && matchToDate;
    });
  }, [mediciones, filterPaciente, filterArea, filterFromDate, filterToDate]);

  const sorted = [...filtered].sort(
    (a, b) =>
      new Date(b.fecha + " " + b.hora) - new Date(a.fecha + " " + a.hora)
  );

  const totalPages = Math.ceil(sorted.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedData = sorted.slice(startIdx, startIdx + itemsPerPage);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 shadow-lg border-2 border-pink-100">
        <h1 className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 mb-2">
          📋 Historial de Mediciones
        </h1>
        <p className="text-purple-600 text-lg font-semibold">
          Consulta todas las mediciones registradas
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-pink-100">
        <h2 className="text-xl font-bold text-pink-600 mb-4">🔍 Filtros</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-bold text-purple-700 mb-2">
              Paciente
            </label>
            <select
              value={filterPaciente}
              onChange={(e) => {
                setFilterPaciente(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-xl border-2 border-pink-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 text-sm"
            >
              <option value="">Todos</option>
              {patients.map((p) => (
                <option key={p.id} value={p.nombre}>
                  {p.nombre}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-purple-700 mb-2">
              Área
            </label>
            <select
              value={filterArea}
              onChange={(e) => {
                setFilterArea(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-xl border-2 border-pink-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 text-sm"
            >
              <option value="">Todas</option>
              <option value="cuero_cabelludo">🧴 Cuero Cabelludo</option>
              <option value="rostro">✨ Rostro</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-purple-700 mb-2">
              Desde
            </label>
            <input
              type="date"
              value={filterFromDate}
              onChange={(e) => {
                setFilterFromDate(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-xl border-2 border-pink-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-purple-700 mb-2">
              Hasta
            </label>
            <input
              type="date"
              value={filterToDate}
              onChange={(e) => {
                setFilterToDate(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-xl border-2 border-pink-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-pink-100">
        {paginatedData.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-3">📊</div>
            <p className="text-lg text-purple-600 font-semibold mb-4">
              No hay mediciones que coincidan con los filtros
            </p>
            <p className="text-sm text-purple-500">
              Total de resultados: {sorted.length}
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-pink-200">
                    <th className="px-4 py-3 text-left font-bold text-purple-700">
                      Paciente
                    </th>
                    <th className="px-4 py-3 text-left font-bold text-purple-700">
                      Fecha
                    </th>
                    <th className="px-4 py-3 text-left font-bold text-purple-700">
                      Hora
                    </th>
                    <th className="px-4 py-3 text-left font-bold text-purple-700">
                      Área
                    </th>
                    <th className="px-4 py-3 text-left font-bold text-purple-700">
                      pH
                    </th>
                    <th className="px-4 py-3 text-left font-bold text-purple-700">
                      Observación
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.map((m) => (
                    <tr
                      key={m.id}
                      className="border-b border-pink-100 hover:bg-pink-50 transition-all"
                    >
                      <td className="px-4 py-3 font-semibold text-pink-700">
                        {m.paciente}
                      </td>
                      <td className="px-4 py-3 text-purple-600">{m.fecha}</td>
                      <td className="px-4 py-3 text-purple-600 font-semibold">
                        {m.hora}
                      </td>
                      <td className="px-4 py-3 text-purple-600">
                        {m.area === "cuero_cabelludo"
                          ? "🧴 Cuero Cabelludo"
                          : "✨ Rostro"}
                      </td>
                      <td className="px-4 py-3 font-bold text-pink-600">
                        {m.ph}
                      </td>
                      <td className="px-4 py-3 text-purple-600 text-xs truncate max-w-xs">
                        {m.notas || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-4 py-3 bg-pink-50 rounded-xl">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-2 rounded-lg bg-pink-200 text-pink-700 font-bold hover:bg-pink-300 disabled:opacity-50 text-sm"
                >
                  ← Anterior
                </button>
                <span className="text-purple-600 font-semibold text-sm">
                  Página {currentPage} de {totalPages} ({sorted.length} total)
                </span>
                <button
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 rounded-lg bg-pink-200 text-pink-700 font-bold hover:bg-pink-300 disabled:opacity-50 text-sm"
                >
                  Siguiente →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
