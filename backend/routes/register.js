const express = require('express');
const { getPool, sql } = require('../db');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

router.get('/', authenticateToken, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const pool = await getPool();
    
    let query = 'SELECT RegisterID, UserID, Date, TimeIn, TimeOut, OnLeave, remark_OnArrival, HoursWorked FROM Register';
    const request = pool.request();

    if (startDate && endDate) {
      query += ' WHERE Date >= @startDate AND Date <= @endDate';
      request.input('startDate', sql.Date, new Date(startDate));
      request.input('endDate', sql.Date, new Date(endDate));
    }

    query += ' ORDER BY Date DESC';
    const result = await request.query(query);
    
    const mapped = result.recordset.map(r => ({
      ...r,
      OnLeave: r.OnLeave ? r.OnLeave.trim().toLowerCase() === 'true' || r.OnLeave.trim() === '1' || r.OnLeave.trim().toLowerCase() === 'yes' : false,
      TimeIn: r.TimeIn ? String(r.TimeIn).substring(0, 5) : '',
      TimeOut: r.TimeOut ? String(r.TimeOut).substring(0, 5) : '',
    }));
    
    res.json(mapped);
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
