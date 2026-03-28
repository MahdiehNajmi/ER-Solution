import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPatientVisit } from "../api/patientVisit";
import { getPatientById } from "../api/patients";

import {
  Container,
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Radio,
  TextField
} from "@mui/material";
import { Grid } from "@mui/material";

export default function PatientVisit() {

  const { patientId } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState({});
  const [hospitals, setHospitals] = useState([]);
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [isReserved, setIsReserved] = useState(false);

  const [visitDatePicker, setVisitDatePicker] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [statusMessage, setStatusMessage] = useState("");

  /* ---------------- PATIENT ---------------- */

  useEffect(() => {
    const fetchPatient = async () => {
      const data = await getPatientById(patientId);
      setPatient(data[0]);
    };

    if (patientId) fetchPatient();
  }, [patientId]);

  /* ---------------- HOSPITALS ---------------- */

  const fetchHospitals = async () => {
    const data = await getPatientVisit();
    setHospitals(data);
  };

  useEffect(() => {
    fetchHospitals();
  }, []);

  /* ---------------- RESERVE ---------------- */

  const handleReserve = async () => {

    await fetch(
      `http://localhost:5001/hospitalReservation/reserve/${selectedHospital}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ waitlistDate: visitDatePicker })
      }
    );

    setIsReserved(true);
    fetchHospitals();
    setStatusMessage("Reserved successfully");
  };

  /* ---------------- CANCEL ---------------- */

  const handleCancel = async () => {

    await fetch(
      `http://localhost:5001/hospitalReservation/cancel/${selectedHospital}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ waitlistDate: visitDatePicker })
      }
    );

    setIsReserved(false);
    fetchHospitals();
    setStatusMessage("Reservation cancelled");
  };

  return (
    <Container sx={{ mt: 4 }}>

      
      {/* PATIENT INFO */}

      {patient && (
        <Paper sx={{ p: 3, mb: 3 }}>

          <Typography variant="h6" gutterBottom>
            Patient Information
          </Typography>

          <Grid container spacing={2}>

            <Grid item xs={6}>
              <Typography><strong>Name:</strong> {patient.patient_name}</Typography>
            </Grid>

            <Grid item xs={6}>
              <Typography><strong>Email:</strong> {patient.email}</Typography>
            </Grid>

            <Grid item xs={6}>
              <Typography><strong>Phone:</strong> {patient.telephone}</Typography>
            </Grid>

            <Grid item xs={6}>
              <Typography><strong>Status:</strong> {patient.membership_sts}</Typography>
            </Grid>

          </Grid>

          <TextField
            type="date"
            label="Visit Date"
            value={visitDatePicker}
            onChange={(e) => setVisitDatePicker(e.target.value)}
            size="small"
            sx={{ mt: 3 }}
            InputLabelProps={{ shrink: true }}
          />

          <Button
            sx={{ mt: 2, ml: 2 }}
            onClick={() =>
              navigate(`/patientDashboard/${patient.patient_id}`, {
                state: { patient }
              })
            }
          >
            Dashboard
          </Button>

        </Paper>
      
      )}

      {/* HOSPITAL TABLE */}
        <Typography variant="h4" gutterBottom>
                  Hospital Waitlist
        </Typography>
      <Paper sx={{ mb: 3 }}>
        

        <Table>

          <TableHead>

            <TableRow>
              <TableCell>Select</TableCell>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Location</TableCell>
              <TableCell>Closest Date</TableCell>
              <TableCell>Queue Number</TableCell>
            </TableRow>

          </TableHead>

          <TableBody>

            {hospitals.length === 0 ? (

              <TableRow>
                <TableCell colSpan={6}>
                  No hospitals found
                </TableCell>
              </TableRow>

            ) : (

              hospitals.map((h) => (

                <TableRow key={h.hospital_id}>

                  <TableCell>
                    <Radio
                      checked={selectedHospital === h.hospital_id}
                      onChange={() =>
                        setSelectedHospital(h.hospital_id)
                      }
                    />
                  </TableCell>

                  <TableCell>{h.hospital_id}</TableCell>
                  <TableCell>{h.hospital_name}</TableCell>
                  <TableCell>{h.hospital_location}</TableCell>
                  <TableCell>{h.waitlist_date}</TableCell>
                  <TableCell>{h.waitlist_count}</TableCell>

                </TableRow>

              ))

            )}

          </TableBody>

        </Table>

      </Paper>

      {/* ACTION BUTTONS */}

      <Button
        variant="contained"
        disabled={!selectedHospital || isReserved}
        onClick={handleReserve}
        sx={{ mr: 2 }}
      >
        Reserve
      </Button>

      <Button
        variant="outlined"
        disabled={!isReserved}
        onClick={handleCancel}
      >
        Cancel
      </Button>

    </Container>
  );
}