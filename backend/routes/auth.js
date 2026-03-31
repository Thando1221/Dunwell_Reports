const express = require('express');
const jwt = require('jsonwebtoken');
const { getPool, sql } = require('../db');
const router = express.Router();

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    const pool = await getPool();
    const result = await pool.request()
      .input('username', sql.NVarChar, username)
      .input('password', sql.NVarChar, password)
      .query('SELECT UserID, Name, Surname, UserRole FROM Users WHERE UserName = @username AND Password = @password');

    if (result.recordset.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = result.recordset[0];
    const token = jwt.sign(
      { userId: user.UserID, name: user.Name, surname: user.Surname, role: user.UserRole },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({ token, user: { id: user.UserID, name: user.Name, surname: user.Surname, role: user.UserRole } });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
