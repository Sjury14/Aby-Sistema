import React from "react";

const MetricCard = ({ title, value, icon, trend }) => (
  <div className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100 hover:shadow-xl transition-all">
    <div className="flex justify-between items-start">
      <div>
        <div className="text-3xl font-bold text-pink-600">{value}</div>
        <div className="text-pink-900 text-sm font-semibold">{title}</div>
      </div>
      <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center text-xl">
        {icon}
      </div>
    </div>
    <div className="mt-3 pt-3 border-t border-pink-100 text-cyan-500 text-sm font-semibold">
      {trend}
    </div>
  </div>
);

export default MetricCard;