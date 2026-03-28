// src/App.jsx
import Patients from './components/patients.jsx';
import PatientVisit from './components/patientVisit.jsx';
import PatientDashboard from './components/patientDashboard.jsx';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


export default function App() {
  // const patientId = 1;

  return (
    
          <div className="app-container">
            <h1>Emergency Department [ER] Service Management</h1>
            <Routes>
              <Route path="/Patients" element={<Patients />} />
              <Route path="/patientVisit/:patientId" element={<PatientVisit />} />
              <Route path="/patientDashboard/:patientId" element={<PatientDashboard />} />
            </Routes>
          </div>
      
    
  );
}