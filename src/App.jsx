import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import PlacementData from './pages/PlacementData';
import FacultyDirectory from './pages/FacultyDirectory';
import BranchInfo from './pages/BranchInfo';
import CampusInfo from './pages/CampusInfo';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminPanel from './pages/AdminPanel';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="placements" element={<PlacementData />} />
          <Route path="faculty" element={<FacultyDirectory />} />
          <Route path="branches" element={<BranchInfo />} />
          <Route path="campus" element={<CampusInfo />} />
          <Route path="admin" element={<AdminPanel />} />
        </Route>
        {/* Routes without Navbar */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;