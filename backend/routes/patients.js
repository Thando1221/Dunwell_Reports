const express = require('express');
const { getPool, sql } = require('../db');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

router.get('/', authenticateToken, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const pool = await getPool();
    
    let query = 'SELECT PatientID, PatientName, PatientSurname, Patient_ContactNo, Patient_Email, DOB, Address, CreatedDate, Gender FROM Patients';
    const request = pool.request();

    if (startDate && endDate) {
      query += ' WHERE CreatedDate >= @startDate AND CreatedDate <= @endDate';
      request.input('startDate', sql.Date, new Date(startDate));
      request.input('endDate', sql.Date, new Date(endDate));
    }

    query += ' ORDER BY CreatedDate DESC';
    const result = await request.query(query);
    res.json(result.recordset);
  } catch (err) {
    console.error('Patients error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
