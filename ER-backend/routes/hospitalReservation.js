const express = require('express');
const router = express.Router();
const hospitalReservationController = require('../controllers/hospitalReservation');


router.put(
  '/reserve/:hospitalId',
  hospitalReservationController.reserveHospitalWaitlist
);

router.put(
  '/cancel/:hospitalId',
  hospitalReservationController.cancelReservationHospitalWaitlist
);


module.exports = router;
