
import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  unit: string;
  icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, unit, icon }) => {
  return (
    <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 flex items-center space-x-4">
      <div className="p-3 bg-green-500/80 rounded-full">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-300">{label}</p>
        <p className="text-2xl font-bold text-white">
          {value} <span className="text-lg font-medium text-gray-400">{unit}</span>
        </p>
      </div>
    </div>
  );
};

export default StatCard;
