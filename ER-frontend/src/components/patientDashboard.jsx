import { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import { getPatientDashboard } from "../api/patientDashboard";

import {
  Container,
  Paper,
  Typography,
  Grid,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody
} from "@mui/material";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

export default function PatientDashboard() {
  const { patientId } = useParams();
  const location = useLocation();
  const patient = location.state?.patient;

  const [dashboardData, setDashboardData] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const data = await getPatientDashboard(patientId);
        setDashboardData(data);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      }
    };

    if (patientId) fetchDashboardData();
  }, [patientId]);

  // Transform data for bar chart
  const chartData =
    dashboardData?.map((d) => ({
      hospital: d.hospital_name,
      waitTime: d.total_wait_time
    })) || [];

  return (
    <Container sx={{ mt: 4 }}>

      {/* PATIENT INFO */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Patient Information
        </Typography>

        {patient ? (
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
        ) : (
          <Typography>Loading patient info...</Typography>
        )}
      </Paper>

      {/* BAR CHART */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Wait Time by Hospital (minutes)
        </Typography>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="hospital" />
            <YAxis label={{ value: "Minutes", angle: -90, position: "insideLeft" }} />
            <Tooltip />
            <Bar dataKey="waitTime" fill="#1976d2" />
          </BarChart>
        </ResponsiveContainer>
      </Paper>

      {/* VISIT RECORDS TABLE */}
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom>
          Patient Visit Records
        </Typography>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Visit Date</TableCell>
              <TableCell>Hospital</TableCell>
              <TableCell>Location</TableCell>
              <TableCell>Urgency</TableCell>
              <TableCell>Notes</TableCell>
              <TableCell>Total Wait (min)</TableCell>
              <TableCell>Outcome</TableCell>
              <TableCell>Satisfaction</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {dashboardData.length > 0 ? (
              dashboardData.map((h, idx) => (
                <TableRow key={idx}>
                  <TableCell>{h.formatted_visit_date}</TableCell>
                  <TableCell>{h.hospital_id} - {h.hospital_name}</TableCell>
                  <TableCell>{h.hospital_location}</TableCell>
                  <TableCell>{h.urgency_level}</TableCell>
                  <TableCell>{h.notes}</TableCell>
                  <TableCell>{h.total_wait_time}</TableCell>
                  <TableCell>{h.patient_outcome}</TableCell>
                  <TableCell>{h.patient_satisfaction}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8}>Loading...</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}