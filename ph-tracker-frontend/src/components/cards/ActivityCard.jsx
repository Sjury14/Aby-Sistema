import React from "react";

const ActivityCard = ({ paciente, area, ph, hora }) => (
  <div className="bg-gradient-to-r from-pink-100 to-pink-200 rounded-xl p-4 border-l-4 border-pink-600">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-xl flex-shrink-0">
        {area === "cuero_cabelludo" ? "🧴" : "✨"}
      </div>
      <div className="flex-1">
        <div className="text-pink-600 font-bold">{paciente}</div>
        <div className="text-purple-700 text-sm">
          {area === "cuero_cabelludo" ? "Cuero Cabelludo" : "Rostro"} • pH {ph}
        </div>
      </div>
      <div className="text-pink-600 font-bold">{hora}</div>
    </div>
  </div>
);

export default ActivityCard;