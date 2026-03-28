import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getPatientVisit } from '../api/patientVisit';
import { getPatientById } from '../api/patients';
import { useNavigate } from "react-router-dom";
import '../styles/patientVisit.css';

export default function PatientVisit() {
  console.log('params:', useParams());
  const { patientId } = useParams(); // get patientId from URL
  console.log('Received patientId:', patientId);
  
  const [patient, setPatient] = useState({});
  const [hospitals, setHospitals] = useState([]);
  const[selectedHospital, setSelectedHospital] = useState(null);
  const[isReserved, setIsReserved] = useState(false);
  const[visitDatePicker, setVisitDatePicker] = useState(new Date().toISOString().split('T')[0]);
  const [statusMessage, setStatusMessage] = useState('');
  const navigate = useNavigate();

  // Fetch patient info
  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const data = await getPatientById(patientId);
        setPatient( data[0] );
        console.log('/////Patient data:', data[0]);
      } catch (err) {
        console.error('Error fetching patient:', err);
      }
    };
    if (patientId) fetchPatient();
  }, [patientId]);

  console.log('****Patient data:', patient);

   const fetchHospitals = async () => {
    try {
      const data = await getPatientVisit();
      setHospitals(data);
    } catch (err) {
      console.error("Error fetching visits:", err);
    }
  };
  // Fetch  Hospitals for patient visits
 useEffect(() => {
  fetchHospitals();
}, []);

console.log('***patient:', patient);
console.log('***hospitals:', hospitals);

// Handle reservation
const handleReserve = async () => {
  try {
console.log('**** date to reserve:', visitDatePicker);
      await fetch(`http://localhost:5001/hospitalReservation/reserve/${selectedHospital}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ waitlistDate: visitDatePicker })}
      
      );

    setIsReserved(true);
    // Refresh hospitals to update waitlist_count
    await fetchHospitals();
    setStatusMessage('Reserved successfully');

    // const data = await getPatientVisit();
    // setHospitals(data);

  } catch (err) {
    console.error("Reservation failed:", err);
    setStatusMessage('Reservation failed. Please try again.');

  }
};
// Handle cancellation
const handleCancel = async () => {

  if (!selectedHospital || !visitDatePicker) {
    console.error('Hospital or date not selected!');
    return;
  }

  try {
    await fetch(`http://localhost:5001/hospitalReservation/cancel/${selectedHospital}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ waitlistDate: visitDatePicker }) // must match backend
    });

    setIsReserved(false);
     // Refresh hospitals to update waitlist_count
    await fetchHospitals();
    setStatusMessage('Cancelled successfully');

  } catch (err) {
    console.error("Cancel failed:", err);
    setStatusMessage('Failed to cancel reservation. Please try again.');
  }
};

  return (
    <div className="hospital-waitlist-container">

      {/* Patient info at top */}
      {
      (patient&&
       <div className="patient-info">
          <p><strong>Name:</strong> <span>{patient.patient_name}</span></p>
          <p><strong>Email:</strong> <span>{patient.email}</span></p>
          <p><strong>Phone:</strong> <span>{patient.telephone}</span></p>
          <p><strong>Status:</strong> <span>{patient.membership_sts}</span></p>
          <p><strong>Visit Date:</strong>  
              <span>
                <input 
                type="date" 
                value={visitDatePicker} 
                onChange={(e) => setVisitDatePicker(e.target.value)} 
                />
              </span>
           </p>
            <p>
              <div className="button-group">
              <button className='btn btn-visit'
                  onClick={() =>
                    navigate(`/patientDashboard/${patient.patient_id}`, {
                      state: { patient }
                    })
                  }
                >
                Dashboard
              </button>
              </div>
            </p>
           {statusMessage && (
              <p className="status-message">{statusMessage}</p>
            )}
       </div>
      )}
        <h2>Waitlist per Hospital</h2>

      {/* hospitals table */}
      <table className="hospital-grid">

        <thead>
          <tr>
            <th>Select</th>
            <th>ID</th>
            <th>Name</th>
            <th>Location</th>
            <th> Date</th>
            <th>Waitlist Count</th>
          
          </tr>
        </thead>
        <tbody>
          {hospitals.length === 0 ? (
            <tr><td colSpan="7">No hospitals found</td></tr>
          ) : (
            hospitals.map((h, idx) => (
              <tr key={idx}>
                <td>
                  <input
                    type="radio"
                    name="hospitalSelect"
                    value={h.hospital_id}
                    checked={selectedHospital === h.hospital_id}
                    onChange={() => setSelectedHospital(h.hospital_id)}
                  />
                </td>
                <td>{h.hospital_id}</td>
                <td>{h.hospital_name}</td>
                <td>{h.hospital_location}</td>
                <td>{new Date(h.waitlist_date).toISOString().split('T')[0]}</td>
                <td>{h.waitlist_count}</td>
              
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div className="button-group">
        <button className='btn btn-create'
          disabled={!selectedHospital || isReserved}
          onClick={handleReserve}
        >
               Reserve
        </button>
        <button className='btn btn-cancel'
          disabled={!isReserved}
          onClick={handleCancel}
        >
              Cancel
        </button>
      </div>
    </div>
  );
}