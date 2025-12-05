const express = require('express');
const pool = require('../db');
const router = express.Router();

router.get('/', async (req, res) => {
  const [rows] = await pool.query(
    `SELECT m.*, u.nome usuario, c.nome curso
     FROM Matricula m
     JOIN Usuario u ON u.id=m.usuario_id
     JOIN Curso c ON c.id=m.curso_id`
  );
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { usuario_id, curso_id } = req.body;
  await pool.query("INSERT INTO Matricula (usuario_id,curso_id) VALUES (?,?)",
    [usuario_id, curso_id]);
  res.json({ message: "Matrícula criada" });
});

module.exports = router;