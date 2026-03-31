const express = require('express');
const { getPool, sql } = require('../db');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

router.get('/', authenticateToken, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const pool = await getPool();
    
    let query = `SELECT AppointID, PatientID, MedicalAidNumber, StartTime, EndTime, UserID, 
      MedicalAidName, Status, ServiceName, ServicePrice, MedicalAid_MainMember, 
      MainMember__IDNo, MedicalAid_option, PaymentMethod, FinalPrice, IsStudent, isFollow_Up 
      FROM Appointments`;
    const request = pool.request();

    if (startDate && endDate) {
      query += ' WHERE StartTime >= @startDate AND StartTime <= @endDate';
      request.input('startDate', sql.DateTime, new Date(startDate));
      request.input('endDate', sql.DateTime, new Date(endDate));
    }

    query += ' ORDER BY StartTime DESC';
    const result = await request.query(query);
    
    // Convert bit/nvarchar to boolean for frontend compatibility
    const mapped = result.recordset.map(a => ({
      ...a,
      IsStudent: !!a.IsStudent,
      isFollow_Up: a.isFollow_Up === 'Yes' || a.isFollow_Up === '1' || a.isFollow_Up === true,
    }));
    
    res.json(mapped);
  } catch (err) {
    console.error('Appointments error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
