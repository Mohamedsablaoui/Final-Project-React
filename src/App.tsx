import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Tracking from './pages/Tracking';
import Orders from './pages/Orders';
import CreateOrder from './pages/CreateOrder';
import Deliveries from './pages/Deliveries';
import Calendar from './pages/Calendar';
import AboutUs from './pages/AboutUs';
import Settings from './pages/Settings';
import './App.css';

function App() {
  console.log('App component rendering...');
  
  return (
    <div className="App">
      <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-order" element={<CreateOrder />} />
          <Route path="/tracking" element={<Tracking />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/deliveries" element={<Deliveries />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
    </div>
  );
}

export default App;
