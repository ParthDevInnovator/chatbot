import React from 'react';
import campusInfo from '../data/campusInfo.json';

const CampusInfo = () => {
  return (
    <div className="bg-gray-900 min-h-screen p-8 text-white">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10 text-blue-400">Campus Information 🏢</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campusInfo.map((building, index) => (
            <div key={index} className="bg-gray-800 rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-4 text-blue-300 border-b border-gray-600 pb-2">{building.building}</h2>
              <ul className="space-y-2 mt-4 list-disc list-inside">
                {building.departments.map((dept, deptIndex) => (
                  <li key={deptIndex}>{dept}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CampusInfo;