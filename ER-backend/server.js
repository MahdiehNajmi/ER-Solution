const express = require('express');
const cors = require('cors');
require('dotenv').config(); 
const app = express(); //create express app
app.use(cors()); // if backend and frontend are on different ports, enable CORS to        allow cross-origin requests
app.use(express.json()); // Middleware to parse JSON bodies

app.use((req, res, next) => {
  console.log('Incoming request:', req.method, req.url);
  next();
});
// Routes
const patientsRoutes = require('./routes/patients');
app.use('/patients', patientsRoutes);

const patientVisitRoutes = require('./routes/patientVisit');
app.use('/patientVisit', patientVisitRoutes);

const hospitalReservationRoutes = require('./routes/hospitalReservation');
app.use('/hospitalReservation', hospitalReservationRoutes);

const patientDashboardRoutes = require('./routes/patientDashboard');
app.use('/patientDashboard', patientDashboardRoutes);

app.get('/', (req, res) => res.send('Backend is running'));

const PORT = process.env.PORT || 5001;
app.listen(PORT, '0.0.0.0', () => console.log(`Server running on port ${PORT}`));