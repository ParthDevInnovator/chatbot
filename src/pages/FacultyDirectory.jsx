import React from 'react';
import facultyData from '../data/facultyData.json';

const FacultyDirectory = () => {
  return (
    <div className="bg-gray-900 min-h-screen p-8 text-white">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10 text-blue-400">Faculty Directory 🧑‍🏫</h1>
        <div className="space-y-12">
          {facultyData.departments.map((dept, index) => (
            <div key={index} className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-3xl font-semibold mb-6 border-b-2 border-blue-500 pb-2">{dept.name}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dept.faculty.map((member, fIndex) => (
                  <div key={fIndex} className="bg-gray-700 p-4 rounded-md shadow-md">
                    <h3 className="text-xl font-bold text-blue-300">{member.name}</h3>
                    <p className="text-gray-300">{member.designation}</p>
                    <p className="text-gray-400"><strong>Qualification:</strong> {member.qualification}</p>
                    <p className="text-gray-400"><strong>Contact:</strong> {member.contact}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FacultyDirectory;