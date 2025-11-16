import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Mediciones from './pages/Mediciones';
import Pacientes from './pages/Pacientes';
import Recomendaciones from './pages/Recomendaciones';
import Historial from './pages/Historial';
import Usuarios from './pages/Usuarios';

function App() {
  return (
    <Router>
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-4">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/mediciones" element={<Mediciones />} />
            <Route path="/pacientes" element={<Pacientes />} />
            <Route path="/recomendaciones" element={<Recomendaciones />} />
            <Route path="/historial" element={<Historial />} />
            <Route path="/usuarios" element={<Usuarios />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;