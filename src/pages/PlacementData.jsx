import React from 'react';
import placementData from '../data/placementData.json';

const PlacementData = () => {
  return (
    <div className="bg-gray-900 min-h-screen p-8 text-white">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10 text-blue-400">Placement Statistics 📊</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {placementData.map((branch, index) => (
            <div key={index} className="bg-gray-800 rounded-lg shadow-lg p-6 transform hover:scale-105 transition-transform duration-300">
              <h2 className="text-2xl font-semibold mb-4 text-blue-300">{branch.branch}</h2>
              {branch.isNew ? (
                <p className="text-gray-400 mt-8 text-center">No placement data available as this is a new branch.</p>
              ) : (
                <div className="space-y-3">
                  <p><strong>Students Placed:</strong> {branch.studentsPlaced} / {branch.totalStudents}</p>
                  <p><strong>Highest Package:</strong> <span className="text-green-400 font-bold">{branch.highestPackage}</span></p>
                  <p><strong>Average Package:</strong> <span className="text-yellow-400 font-bold">{branch.averagePackage}</span></p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlacementData;