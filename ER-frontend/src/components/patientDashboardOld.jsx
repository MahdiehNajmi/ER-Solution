import { useState, useEffect } from 'react';
import { useParams , useLocation } from 'react-router-dom';
import { getPatientDashboard } from '../api/patientDashboard';
import '../styles/patientDashboard.css';

export default function PatientDashboard() {
  const { patientId } = useParams();
  const location = useLocation();
  const patient = location.state?.patient;
  console.log('Received patientId:', patientId);
  console.log('Location state:', location.state);
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const data = await getPatientDashboard(patientId);
        setDashboardData(data);
        console.log('Fetched dashboard data:', data);
      } catch (error) {
        console.error("Error fetching patient dashboard data:", error);
      }
    };

    if (patientId) {
      fetchDashboardData();
    }
  }, [patientId]);

  return (
    <div>
        <div className="patient-dashboard-container">
            <h2>Patient Info</h2>
            {patient ? (
                <div>
                <p><strong>Name:</strong> {patient.patient_name}</p>
                <p><strong>Email:</strong> {patient.email}</p>
                <p><strong>Phone:</strong> {patient.telephone}</p>
                <p><strong>Status:</strong> {patient.membership_sts}</p>
                </div>
            ) : (
                <p>Loading...</p>
            )}
        </div>


        <div className="patient-dashboard-container">
            <h2>Patient Visit Records</h2>
         <table className="dashboard-grid">
            <thead>
            <tr>
                <th>Hospital Name</th>
                <th> Location</th>
                <th>Urgency </th>
                <th>Visit Date</th>
                <th>Notes</th>
                <th>Total Wait time</th>
                <th>Patient Outcome</th>
                <th>Patient satisfaction</th>
            
            </tr>
            </thead>
            <tbody>
              {dashboardData ? (
                dashboardData.map((h, idx) => (
                  <tr key={idx}>
                    <td>
                    {h.hospital_id} - {h.hospital_name}
                    </td>
                    <td>{h.hospital_location}</td>
                    <td>{h.urgency_level}</td>
                    <td>{h.formatted_visit_date}</td>
                    <td>{h.notes}</td>
                    <td>{h.total_wait_time}</td>
                    <td>{h.patient_outcome}</td>
                    <td>{h.patient_satisfaction}</td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="8">Loading...</td></tr>
              )}
            </tbody>
        </table>
        </div>
         
    </div>
  );
}