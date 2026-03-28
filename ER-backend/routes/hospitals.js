const express = require('express');
const router = express.Router();
const patientsController = require('../controllers/hospitalController');

//hospitals information routes
 router.get('/', hospitalsController.getHospitals);

module.exports = router;