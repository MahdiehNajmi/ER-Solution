const API_URL = 'http://localhost:5001';

export async function getPatientVisit(hospitalId) {
  let url;

  // if (hospitalId) {
  //   url = `${API_URL}/patientVisit/${hospitalId}`;
  // } else {
    url = `${API_URL}/patientVisit`;
  // }

  console.log("Fetching:", url);
  const response = await fetch(url);
  if (!response.ok) throw new Error("Failed to fetch patient visits");
  return  response.json();
}