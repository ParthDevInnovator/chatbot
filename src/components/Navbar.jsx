import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const linkClass = ({ isActive }) => 
    isActive 
      ? 'text-white bg-blue-600 px-3 py-2 rounded-md' 
      : 'text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md';

  return (
    <nav className="bg-gray-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-white text-2xl font-bold">CollegeBot 🤖</NavLink>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/placements" className={linkClass}>Placements</NavLink>
              <NavLink to="/faculty" className={linkClass}>Faculty</NavLink>
              <NavLink to="/branches" className={linkClass}>Branches</NavLink>
              <NavLink to="/campus" className={linkClass}>Campus</NavLink>
              <NavLink to="/admin" className={linkClass}>Admin</NavLink>
              <NavLink to="/login" className="text-gray-300 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md">Login</NavLink>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;