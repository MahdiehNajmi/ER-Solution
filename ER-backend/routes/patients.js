const express = require('express');
const router = express.Router();
const patientsController = require('../controllers/patientsController');

//patients information routes
 router.get('/', patientsController.getPatients);
 router.get('/:id', patientsController.getPatientById);
 router.post('/', patientsController.createPatient);
 router.delete('/:id', patientsController.deletePatient);
 router.put('/:id', patientsController.updatePatient);

module.exports = router;