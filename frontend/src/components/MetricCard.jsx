import React from "react";

export const MetricCard = ({ title, value, icon, trend }) => (
  <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-pink-100 hover:shadow-2xl hover:-translate-y-2 transition-all">
    <div className="flex justify-between items-start mb-6">
      <div>
        <div className="text-4xl font-bold text-pink-600 mb-2">{value}</div>
        <div className="text-pink-900 text-lg font-semibold">{title}</div>
      </div>
      <div className="w-16 h-16 bg-gradient-to-br from-pink-100 to-pink-200 rounded-xl flex items-center justify-center text-3xl">
        {icon}
      </div>
    </div>
    <div className="border-t-2 border-pink-100 pt-4 text-cyan-400 font-semibold">
      {trend}
    </div>
  </div>
);
