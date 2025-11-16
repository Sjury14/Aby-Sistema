import React from "react";

export default function RecentActivityItem({
  id,
  paciente,
  area,
  ph,
  hora,
  onEdit,
  onDelete,
  onHistory,
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl px-6 py-4 bg-gradient-to-r from-pink-50 to-pink-100 border-2 border-pink-200 hover:shadow-md transition-all">
      <div className="flex items-center gap-3 flex-1">
        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-lg shadow-sm flex-shrink-0">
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
      </div>

      <div className="text-pink-700 font-semibold text-xs whitespace-nowrap mr-4">
        {hora}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={onEdit}
          data-testid="edit-btn"
          aria-label="Editar medición"
          className="w-9 h-9 rounded-full bg-pink-100 hover:bg-pink-200 flex items-center justify-center text-pink-700 shadow-sm transition-all hover:shadow-md"
          title="Editar"
        >
          ✏️
        </button>
        <button
          onClick={onHistory}
          data-testid="history-btn"
          aria-label="Ver historial del paciente"
          className="w-9 h-9 rounded-full bg-cyan-100 hover:bg-cyan-200 flex items-center justify-center text-cyan-700 shadow-sm transition-all hover:shadow-md"
          title="Historial"
        >
          📋
        </button>
        <button
          onClick={onDelete}
          data-testid="delete-btn"
          aria-label="Eliminar medición"
          className="w-9 h-9 rounded-full bg-red-100 hover:bg-red-200 flex items-center justify-center text-red-700 shadow-sm transition-all hover:shadow-md"
          title="Eliminar"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
