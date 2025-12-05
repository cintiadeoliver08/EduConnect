// routes/cursos.js
const express = require('express');
const pool = require('../db');

const router = express.Router();

// Listar cursos
router.get('/', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Curso ORDER BY id DESC');
    res.json(rows);
  } catch (err) { next(err); }
});

// Criar curso
router.post('/', async (req, res, next) => {
  try {
    const { nome, carga_horaria, status } = req.body;
    if (!nome || !carga_horaria) return res.status(400).json({ error: 'Campos obrigatórios faltando' });

    const [result] = await pool.query(
      'INSERT INTO Curso (nome, carga_horaria, status) VALUES (?, ?, ?)',
      [nome, carga_horaria, status || 'ATIVO']
    );
    res.status(201).json({ id: result.insertId, nome, carga_horaria, status: status || 'ATIVO' });
  } catch (err) { next(err); }
});

// Atualizar curso
router.put('/:id', async (req, res, next) => {
  try {
    const { nome, carga_horaria, status } = req.body;
    await pool.query('UPDATE Curso SET nome = ?, carga_horaria = ?, status = ? WHERE id = ?', [nome, carga_horaria, status, req.params.id]);
    res.json({ message: 'Atualizado' });
  } catch (err) { next(err); }
});

// Deletar curso
router.delete('/:id', async (req, res, next) => {
  try {
    await pool.query('DELETE FROM Curso WHERE id = ?', [req.params.id]);
    res.status(204).send();
  } catch (err) { next(err); }
});

module.exports = router;
