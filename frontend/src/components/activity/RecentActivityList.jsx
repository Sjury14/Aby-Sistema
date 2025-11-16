import React, { useState, useEffect } from "react";
import RecentActivityItem from "./RecentActivityItem";

export default function RecentActivityList({
  mediciones,
  onEdit,
  onDelete,
  onHistory,
  loading = false,
  error = null,
}) {
  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="text-lg text-purple-600 font-semibold">
          ⏳ Cargando mediciones...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 bg-red-50 rounded-xl border-2 border-red-200 p-4">
        <div className="text-red-600 font-semibold">⚠️ {error}</div>
      </div>
    );
  }

  if (mediciones.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-5xl mb-3">📊</div>
        <div className="text-lg text-purple-600 font-semibold">
          Aún no hay mediciones registradas
        </div>
        <p className="text-sm text-purple-500 mt-1">
          Comienza agregando una nueva medición con el botón "+"
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {mediciones.map((m) => (
        <RecentActivityItem
          key={m.id}
          id={m.id}
          paciente={m.paciente}
          area={m.area}
          ph={m.ph}
          hora={m.hora}
          onEdit={() => onEdit(m)}
          onDelete={() => onDelete(m)}
          onHistory={() => onHistory(m.paciente)}
        />
      ))}
    </div>
  );
}
