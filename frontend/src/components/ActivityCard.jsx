import React from "react";

export const ActivityCard = ({ paciente, area, ph, hora }) => (
  <div className="bg-gradient-to-r from-pink-100 to-pink-200 rounded-2xl p-6 border-l-4 border-pink-600 hover:translate-x-1 transition-all">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
        {area === "cuero_cabelludo" ? "🧴" : "✨"}
      </div>
      <div className="flex-1">
        <div className="text-pink-600 font-bold text-lg">{paciente}</div>
        <div className="text-purple-700">
          {area === "cuero_cabelludo" ? "Cuero Cabelludo" : "Rostro"} • pH {ph}
        </div>
      </div>
      <div className="text-pink-600 font-bold text-right whitespace-nowrap">
        {hora}
      </div>
    </div>
  </div>
);
