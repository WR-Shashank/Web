import React from 'react';
import { BarChart3, PieChart, TrendingUp } from 'lucide-react';

const DashboardMockup: React.FC = () => {
  return (
    <div className="relative">
      {/* Main Dashboard */}
      <div className="bg-white rounded-2xl shadow-2xl p-6 relative z-10">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-800">Overview</h3>
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="w-3 h-3 bg-blue-500 rounded-full mb-2"></div>
            <div className="text-xs text-gray-600">30 Days</div>
          </div>
          <div className="bg-gray-50 p-3 rounded-lg">
            <div className="w-3 h-3 bg-gray-400 rounded-full mb-2"></div>
            <div className="text-xs text-gray-600">Data Point</div>
          </div>
          <div className="bg-sky-50 p-3 rounded-lg">
            <div className="w-3 h-3 bg-sky-500 rounded-full mb-2"></div>
            <div className="text-xs text-gray-600">Analytics</div>
          </div>
        </div>

        {/* Bar Chart Mockup */}
        <div className="mb-6">
          <div className="flex items-end space-x-2 h-32">
            {[40, 60, 30, 80, 45, 70, 35, 90, 25, 65, 50, 75].map((height, index) => (
              <div
                key={index}
                className={`${index % 3 === 0 ? 'bg-yellow-400' : index % 3 === 1 ? 'bg-green-400' : 'bg-blue-400'} rounded-sm flex-1`}
                style={{ height: `${height}%` }}
              ></div>
            ))}
          </div>
        </div>

        <div className="flex justify-between text-xs text-gray-500">
          <span>Jan</span>
          <span>Dec</span>
        </div>
      </div>

      {/* Stats Card */}
      <div className="absolute -top-6 -right-6 bg-white rounded-xl shadow-lg p-4 z-20 min-w-[120px]">
        <div className="flex items-center space-x-2 mb-2">
          <TrendingUp size={16} className="text-green-500" />
          <span className="text-xs text-gray-600">Revenue</span>
        </div>
        <div className="text-lg font-bold text-gray-800">359k</div>
        <div className="text-xs text-green-500">+12.5%</div>
      </div>

      {/* Pie Chart Card */}
      <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg p-4 z-20">
        <div className="w-16 h-16 relative">
          <svg className="w-16 h-16 transform -rotate-90">
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="#e5e7eb"
              strokeWidth="8"
              fill="none"
            />
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="#3b82f6"
              strokeWidth="8"
              fill="none"
              strokeDasharray="120 60"
              className="animate-pulse"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <PieChart size={16} className="text-blue-500" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardMockup;