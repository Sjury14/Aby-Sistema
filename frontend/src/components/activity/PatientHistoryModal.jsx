import React, { useState, useEffect } from "react";

export default function PatientHistoryModal({
  isOpen,
  patientName,
  measurements = [],
  onClose,
  onViewAll,
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalPages = Math.ceil(measurements.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedMeasurements = measurements.slice(
    startIdx,
    startIdx + itemsPerPage
  );

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
        onClick={onClose}
        role="presentation"
      />
      <div className="fixed z-50 inset-0 grid place-items-center p-4">
        <div
          className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border-2 border-pink-200 p-6 max-h-[80vh] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          data-testid="history-modal"
          aria-labelledby="history-modal-title"
        >
          <h2
            id="history-modal-title"
            className="text-3xl font-bold text-pink-600 mb-1"
          >
            📋 Historial de {patientName}
          </h2>
          <p className="text-purple-600 text-sm mb-6">
            Últimas mediciones registradas
          </p>

          {measurements.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-2">📊</div>
              <p className="text-purple-600 font-semibold">
                No hay mediciones para este paciente
              </p>
            </div>
          ) : (
            <>
              {/* Table */}
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm" data-testid="history-table">
                  <thead>
                    <tr className="border-b-2 border-pink-200">
                      <th className="px-3 py-3 text-left font-bold text-purple-700">
                        Fecha
                      </th>
                      <th className="px-3 py-3 text-left font-bold text-purple-700">
                        Hora
                      </th>
                      <th className="px-3 py-3 text-left font-bold text-purple-700">
                        Área
                      </th>
                      <th className="px-3 py-3 text-left font-bold text-purple-700">
                        pH
                      </th>
                      <th className="px-3 py-3 text-left font-bold text-purple-700">
                        Observación
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedMeasurements.map((m) => (
                      <tr
                        key={m.id}
                        className="border-b border-pink-100 hover:bg-pink-50 transition-all"
                      >
                        <td className="px-3 py-3 text-pink-700 font-semibold">
                          {m.fecha}
                        </td>
                        <td className="px-3 py-3 text-purple-600 font-semibold">
                          {m.hora}
                        </td>
                        <td className="px-3 py-3 text-purple-600">
                          {m.area === "cuero_cabelludo"
                            ? "🧴 Cuero Cabelludo"
                            : "✨ Rostro"}
                        </td>
                        <td className="px-3 py-3 font-bold text-pink-600">
                          {m.ph}
                        </td>
                        <td className="px-3 py-3 text-purple-600 text-xs truncate max-w-xs">
                          {m.notas || "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between mb-6 px-3 py-2 bg-pink-50 rounded-xl">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1 rounded-lg bg-pink-200 text-pink-700 font-bold hover:bg-pink-300 disabled:opacity-50 text-sm"
                  >
                    ← Anterior
                  </button>
                  <span className="text-purple-600 font-semibold text-sm">
                    Página {currentPage} de {totalPages}
                  </span>
                  <button
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 rounded-lg bg-pink-200 text-pink-700 font-bold hover:bg-pink-300 disabled:opacity-50 text-sm"
                  >
                    Siguiente →
                  </button>
                </div>
              )}
            </>
          )}

          {/* Buttons */}
          <div className="flex gap-3 justify-end border-t-2 border-pink-200 pt-6">
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-2xl bg-pink-100 text-pink-700 font-bold hover:bg-pink-200 transition-all"
            >
              Cerrar
            </button>
            {measurements.length > 0 && (
              <button
                onClick={onViewAll}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-pink-600 text-white font-bold hover:shadow-lg transition-all"
              >
                Ver Todo →
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
