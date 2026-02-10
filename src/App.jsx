import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Analysis from './pages/Analysis'; // Import the new page
import FloatingNodeNav from './components/FloatingNodeNav';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <FloatingNodeNav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<Analysis />} />
        </Routes>
        
        <div className="formula-bg">
          Σ (Success) = ∫ (Hardwork) dt
        </div>
      </div>
    </Router>
  );
}

export default App;