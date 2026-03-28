const db = require('../db');

exports.getPatientDashboardData = async (req, res) => {

   try {
    console.log('PatientId:', req.params.patientId);
    const result = await db.query(
        `SELECT DISTINCT
        p.patient_id,
        p.patient_name,
        p.email,
        p.telephone,
        p.membership_sts,
        u.urgency_level,
        h.hospital_id,
        h.hospital_name,
        h.hospital_location,
        v.visit_date,
        TO_CHAR(v.visit_date, 'FMMonth DD, YYYY') AS formatted_visit_date,
        v.notes,
        v.total_wait_time,
        v.ave_visit_time,
        v.patient_outcome,
        v.patient_satisfaction
      FROM patient_hospital_visit v
      JOIN patients p ON v.patient_id = p.patient_id
      JOIN hospital h ON v.hospital_id = h.hospital_id
      JOIN urgency u ON v.urgency_id = u.urgency_id
      WHERE p.patient_id = $1
      ORDER BY v.visit_date`,
      [req.params.patientId]);

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch patient Data' });
  }

};

