const express = require('express');
const router = express.Router();
const patientVisitController = require('../controllers/patientVisitController');


// router.get('/:patientId', patientVisitController.getPatientVisitdata); 
router.get('/', patientVisitController.getallhospitalsdata); 
router.get('/:hospitalId', patientVisitController.gethospitalsdata);  


module.exports = router;