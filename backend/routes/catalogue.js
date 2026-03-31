const express = require('express');
const { getPool } = require('../db');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

router.get('/', authenticateToken, async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request()
      .query('SELECT CatalougeID, Type, Name, Price, discount FROM Catalogue');
    res.json(result.recordset);
  } catch (err) {
    console.error('Catalogue error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
