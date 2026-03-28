const db = require('../db');

//Get  patients information

exports.getPatients = async (req, res) => {
  try {
    const resultQuery= `select p.patient_id,
                                   p.patient_name,
                                   p.email,
                                   p.telephone,
                                   p.membership_sts 
                                   from patients p 
                                   ORDER BY patient_id ASC`

    const result = await db.query(resultQuery);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch patients' });
  }
}; 
exports.getPatientById = async (req, res) => {
  try {
    const resultQuery= `select p.patient_id,
                                   p.patient_name,
                                   p.email,
                                   p.telephone,
                                   p.membership_sts 
                                   from patients p 
                                   where p.patient_id = $1`

    const result = await db.query(resultQuery, [req.params.id]);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch patients' });
  }
}; 


// Create new patient
exports.createPatient = async (req, res) => {
  const { patient_name, telephone, email, membership_sts } = req.body;

  if (!patient_name) {
    return res.status(400).json({ error: 'patient_name is required' });
  }

  try {
    const duplicateCheck = await db.query(
      'SELECT * FROM patients WHERE patient_name = $1 OR telephone = $2 or email = $3',
      [patient_name, telephone, email]
    );

    if (duplicateCheck.rows.length > 0) {
      return res.status(400).json({ error: 'Patient already exists' });
    }

    const insertQuery = `
      INSERT INTO patients (patient_name, telephone, email, membership_sts)
      VALUES ($1, $2, $3, $4)
      RETURNING patient_id
    `;
    const result = await db.query(insertQuery, [
      patient_name,
      telephone,
      email,
      membership_sts || 'inactive',
    ]);

    res.json({ message: 'Patient created', patient_id: result.rows[0].patient_id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'create patient failed' });
  }
};

// Delete patient

exports.deletePatient = async (req, res) => {
  const { id } = req.params;
  console.log("Deleting patient id:", id);

  try {
    const result = await db.query(
      'DELETE FROM patients WHERE patient_id = $1',
      [id]
    );

    console.log(result.rowCount);
    
    res.json({ message: 'PatientID ' + id + ' deleted' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'delete patient failed' });
  }
};

//Edit patient

exports.updatePatient = async (req, res) => {

  const { id } = req.params;
  const { patient_name, email, telephone, membership_sts } = req.body;

  try {
    const result = await db.query(
      `UPDATE patients 
       SET patient_name=$1, email=$2, telephone=$3, membership_sts=$4, updated_at=NOW()
       WHERE patient_id=$5
       RETURNING *`,
      [patient_name, email, telephone, membership_sts, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    res.json({ message: 'Patient updated', patient: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update patient' });
  }
};