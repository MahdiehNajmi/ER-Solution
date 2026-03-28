const db = require('../db');

//Get all hospitals
exports.getHospitals = async (req, res) => {
  try {
    const result = await db.query(`select h.hospital_id,
                                    h.hospital_name,
                                    h.hospital_location 
                                    from hospital h 
                                    ORDER BY h.hospital_id  ASC`);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch hospitals' });
  }
};  