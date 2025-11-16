import React from "react";

const ActivityCard = ({ paciente, area, ph, hora }) => (
  <div className="bg-gradient-to-r from-pink-100 to-pink-200 rounded-lg sm:rounded-2xl p-3 sm:p-4 border-l-4 border-pink-600">
    <div className="flex items-center gap-2 sm:gap-4">
      <div className="w-8 sm:w-10 md:w-12 h-8 sm:h-10 md:h-12 bg-white rounded-lg sm:rounded-xl flex items-center justify-center text-lg sm:text-xl md:text-2xl flex-shrink-0">
        {area === "cuero_cabelludo" ? "🧴" : "✨"}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-pink-600 font-bold text-xs sm:text-sm md:text-base truncate">
          {paciente}
        </div>
        <div className="text-purple-700 text-xs sm:text-sm">
          {area === "cuero_cabelludo" ? "Cuero Cabelludo" : "Rostro"} • pH{" "}
          {ph}
        </div>
      </div>
      <div className="text-pink-600 font-bold whitespace-nowrap text-xs sm:text-sm md:text-base">
        {hora}
      </div>
    </div>
  </div>
);

export default ActivityCard;