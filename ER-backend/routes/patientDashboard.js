const express = require('express');
const router = express.Router();
const patientDashboardController = require('../controllers/patientDashboardController');


// router.get('/:patientId', patientVisitController.getPatientVisitdata); 
router.get('/:patientId', patientDashboardController.getPatientDashboardData);  
console.log('PatientDashboard route is working' , patientDashboardController.getPatientDashboardData);

module.exports = router;