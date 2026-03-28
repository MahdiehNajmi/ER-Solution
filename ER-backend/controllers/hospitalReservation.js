const db = require('../db');

exports.reserveHospitalWaitlist = async (req, res) => {
    console.log('HospitalId:', req.params.hospitalId, 'Date:', req.body.waitlistDate);

  try {
    const result = await 
      db.query('UPDATE hospital_waitlist SET waitlist_count = waitlist_count + 1 WHERE hospital_id = $1 AND waitlist_date = $2;', [req.params.hospitalId, req.body.waitlistDate]);
    res.json(result.rows);
    console.log('Reservation successful' , result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch hospitals' });
  }
};  

exports.cancelReservationHospitalWaitlist = async (req, res) => {
  try {
        console.log('HospitalId:', req.params.hospitalId, 'Date:', req.body.waitlistDate);

    const result = await 
      db.query('UPDATE hospital_waitlist SET waitlist_count = waitlist_count - 1 WHERE hospital_id = $1 AND waitlist_date = $2;', [req.params.hospitalId, req.body.waitlistDate]);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch hospitals' });
  }
};  