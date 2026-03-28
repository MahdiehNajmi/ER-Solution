import { useState, useEffect } from 'react';
import { getPatients, addPatient, deletePatient } from '../api/patients';
import '../styles/Patients.css'; 
import '../styles/buttons.css';
import { useNavigate} from 'react-router-dom';

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [patientInfo, setPatientInfo] = useState({ patient_name: '', email: '', telephone: '', membership_sts: 'inactive' });
  const [message, setMessage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editPatient, setEditPatient] = useState({});


  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    const data = await getPatients();
    setPatients(data);
  };

  const handleChange = (e) => setPatientInfo({ ...patientInfo, [e.target.name]: e.target.value });
  const navigate = useNavigate();
  const handleDelete = async (id) => {
    try {
    const result = await deletePatient(id);
    setPatients(patients.filter(p => p.patient_id !== id));
    setMessage(result.message || result.error);
    }
    catch (error) {
        console.error('Error deleting patient:', error);
        setMessage('Failed to delete patient. Please try again.');
        return;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Submitting form:', patientInfo);
    const result = await addPatient(patientInfo);
    setMessage(result.message || result.error);
    fetchPatients();
    setPatientInfo({ patient_name: '', email: '', telephone: '', membership_sts: '' });
  };

    // Open modal for editing a patient
    const openModal = (patient) => {
    setEditPatient(patient);
    setIsModalOpen(true);
    };

    // Close modal
    const closeModal = () => {
    setIsModalOpen(false);
    };

    const handleEditChange = (e) => {
    setEditPatient({ ...editPatient, [e.target.name]: e.target.value });
    };

   const updatePatient = async () => {
    try {
        // Call API to update patient
        const response = await fetch(`http://localhost:5001/patients/${editPatient.patient_id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editPatient),
        });
        const result = await response.json();
        console.log('Update response:', result);

        if (response.ok) {
        // Update patients list in UI immediately
        setPatients(patients.map(p => p.patient_id === editPatient.patient_id ? editPatient : p));
        setMessage(result.message || 'Patient updated successfully');
        console.log('Patient updated successfully:', editPatient);
        closeModal(); // close the modal
        } else {
        setMessage(result.error || 'Failed to update patient');
        }
    } catch (err) {
        console.error(err);
        setMessage('Error updating patient');
    }
 };      

  return (
    <div className="patients-container">
      <h1>List of Patients</h1>
      {message && <p>{message}</p>}

    <div className="form-card">

      <form onSubmit={handleSubmit} className="patients-form">
        <input   className="form-field" name="patient_name" value={patientInfo.patient_name} onChange={handleChange} placeholder="Name" required />
        <input className="form-field" name="email" value={patientInfo.email} onChange={handleChange} placeholder="Email" />
        <input className="form-field" name="telephone" value={patientInfo.telephone} onChange={handleChange} placeholder="Phone" />
        <select className="form-field" name="membership_sts" value={patientInfo.membership_sts} onChange={handleChange}>
          <option value="inactive">Inactive</option>
          <option value="active">Active</option>
        </select>
        <div className="button-group">
          <button className="btn btn-create" type="submit">Create</button>
        </div>
      </form>
    </div>

      <table className="patients-grid">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p) => (
            <tr key={p.patient_id}>
              <td>{p.patient_id}</td>
              <td>{p.patient_name}</td>
              <td>{p.email}</td>
              <td>{p.telephone}</td>
              <td>{p.membership_sts}</td>
              <td>
                <div className="button-group">
                  <button className="btn btn-delete" onClick={() => handleDelete(p.patient_id)}>Delete</button>
                  <button className="btn btn-edit" onClick={() => openModal(p)}>Edit</button>   
                  <button className="btn btn-visit" onClick={() => navigate(`/patientVisit/${p.patient_id}`)}>Go to Hospital Visits</button> {/* Navigate to PatientVisit component */}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
                <h2>Edit Patient</h2>
                <div className="modal-fields">
                    <input
                    className="form-field"
                    name="patient_name"
                    value={editPatient.patient_name}
                    onChange={handleEditChange}
                    />
                    <input
                    className="form-field"
                    name="email"
                    value={editPatient.email}
                    onChange={handleEditChange}
                    />
                    <input
                    className="form-field"
                    name="telephone"
                    value={editPatient.telephone}
                    onChange={handleEditChange}
                    />
                    <select
                        className="form-field"
                        name="membership_sts"
                        value={editPatient.membership_sts}
                        onChange={handleEditChange}
                        >
                        <option value="inactive">Inactive</option>
                        <option value="active">Active</option>
                    </select>
                </div>
            <div className="button-group">
              <button className="btn btn-edit" onClick={updatePatient}>Update</button>
              <button className="btn btn-cancel" onClick={closeModal}>Cancel</button>
            </div>
         </div>
        </div>
      )}

    </div>
  );
}