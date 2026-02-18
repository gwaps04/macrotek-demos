// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './Home';
import CoffeeShop from './CoffeeShop';
import RetailStore from './RetailStore';
import HotelResort from './HotelResort'; 
import LawOffice from './LawOffice';
import MacroBot from './MacroBot'; 
import EduBot from './EduBot'; // 1. Import the new component

import './App.css'; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/coffee-shop" element={<CoffeeShop />} />
        <Route path="/retail-store" element={<RetailStore />} />
        <Route path="/hotel-resort" element={<HotelResort />} />
        <Route path="/law-office" element={<LawOffice />} />
        <Route path="/macrobot" element={<MacroBot />} />
        
        {/* 2. Add the Route for EduBot */}
        <Route path="/edubot" element={<EduBot />} />
      </Routes>
    </Router>
  );
}

export default App;