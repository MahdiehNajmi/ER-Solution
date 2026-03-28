const API_URL = 'http://localhost:5001/patientDashboard';

export async function getPatientDashboard(patientId) {
  let url;
  console.log('Fetching dashboard for patientId:', patientId);
    url = `${API_URL}/${patientId}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Failed to fetch patient visits");
  return response.json();
}