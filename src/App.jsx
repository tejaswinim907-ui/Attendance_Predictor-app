import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Calculator from './pages/Calculator';
import Dashboard from './pages/Dashboard';
import BunkCalculator from './pages/BunkCalculator';
import Landing from './pages/Landing';
import Predictor from './pages/Predictor';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Subjects from './pages/Subjects';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/bunk" element={<BunkCalculator />} />
        <Route path="/subjects" element={<Subjects />} />
        <Route path="/predictor" element={<Predictor />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
