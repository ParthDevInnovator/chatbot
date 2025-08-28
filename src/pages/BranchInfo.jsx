import React, { useState } from 'react';
import branchInfo from '../data/branchInfo.json';

const AccordionItem = ({ branch, isOpen, onClick }) => {
  return (
    <div className="border border-gray-700 rounded-lg mb-2">
      <button
        onClick={onClick}
        className="w-full text-left p-4 bg-gray-800 hover:bg-gray-700 focus:outline-none flex justify-between items-center transition-colors"
      >
        <span className="text-xl font-semibold text-blue-300">{branch.name}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>▼</span>
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <div className="p-4 bg-gray-700/50">
          <p><strong>Head of Department (HOD):</strong> {branch.hod}</p>
          <p><strong>Total Students:</strong> {branch.students}</p>
          <h4 className="font-semibold mt-3 mb-1">Facilities:</h4>
          <ul className="list-disc list-inside ml-4">
            {branch.facilities.map((facility, index) => (
              <li key={index}>{facility}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const BranchInfo = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleAccordionClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-gray-900 min-h-screen p-8 text-white">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10 text-blue-400">Branch Information 🏛️</h1>
        <div>
          {branchInfo.map((branch, index) => (
            <AccordionItem
              key={index}
              branch={branch}
              isOpen={openIndex === index}
              onClick={() => handleAccordionClick(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BranchInfo;