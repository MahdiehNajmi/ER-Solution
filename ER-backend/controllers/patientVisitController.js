const db = require('../db');

//get hospital waitlist for a hospitalId
exports.gethospitalsdata = async (req, res) => {

  const hospitalId = req.params.hospitalId;

  try {

    const sql = `
      select h.hospital_id, 
             h.hospital_name, 
             h.hospital_location,
             to_char(w.waitlist_date,'yyyy-mm-dd'),
             w.waitlist_count
      from hospital h
      join hospital_waitlist w on w.hospital_id = h.hospital_id
      join (
          select max(w.waitlist_date) latest_date, w.hospital_id
          from hospital_waitlist w
          group by w.hospital_id
      ) as latest
        on latest.hospital_id = h.hospital_id
       and latest.latest_date = w.waitlist_date
      where (h.hospital_id = $1)
      order by h.hospital_id
    `;

    const result = await db.query(sql, [hospitalId]);

    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch visit data' });
  }
};


// Get all hospitals data with waitlist information

exports.getallhospitalsdata = async (req, res) => {

  try {

    const sql = `
      select h.hospital_id, 
             h.hospital_name, 
             h.hospital_location,
             w.waitlist_date::date,
             w.waitlist_count
      from hospital h
      join hospital_waitlist w on w.hospital_id = h.hospital_id
      join (
          select max(w.waitlist_date) latest_date, w.hospital_id
          from hospital_waitlist w
          group by w.hospital_id
      ) as latest
        on latest.hospital_id = h.hospital_id
       and latest.latest_date = w.waitlist_date
      order by h.hospital_id
    `;

    const result = await db.query(sql);

    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch visit data' });
  }
};

