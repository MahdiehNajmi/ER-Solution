
const API_URL = 'http://localhost:5001/patients';

export async function getPatients() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function getPatientById(id) {
  const res = await fetch(`${API_URL}/${id}`);
    console.log('****:', res);

  return res.json();
}

export async function addPatient(patient) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patient),
  });
  return res.json();
}

export async function updatePatient(id, patient) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patient),
  });
  return res.json();
}

export async function deletePatient(id) {
  console.log('Deleting patient with ID:', id);
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  return res.json();
}