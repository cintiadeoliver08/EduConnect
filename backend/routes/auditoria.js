const express = require('express');
const pool = require('../db');
const router = express.Router();

router.get('/', async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM AuditoriaLog ORDER BY data_hora DESC");
  res.json(rows);
});

module.exports = router;