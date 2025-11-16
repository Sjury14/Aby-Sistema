import React from "react";

const StatCard = ({ title, value, description, icon }) => {
  return (
    <div className="relative overflow-hidden bg-white rounded-xl sm:rounded-2xl shadow-lg border border-pink-100 p-4 sm:p-6">
      <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-r from-pink-300 via-purple-300 to-cyan-300" />
      <div className="flex justify-between items-start">
        <div>
          <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-pink-600">
            {value}
          </div>
          <div className="text-pink-900 text-xs sm:text-sm md:text-base font-semibold mt-1">
            {title}
          </div>
        </div>
        <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-pink-100 rounded-lg sm:rounded-xl flex items-center justify-center text-xl sm:text-2xl md:text-3xl">
          {icon}
        </div>
      </div>
      <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-pink-100 text-cyan-500 text-xs sm:text-sm font-semibold">
        {description}
      </div>
    </div>
  );
};

export default StatCard;