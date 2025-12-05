// routes/usuarios.js
const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../db');
const registrarAuditoria = require("../utils/auditoria");


const router = express.Router();

// Listar usuários (sem senha)
router.get('/', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT id, nome, email, perfil FROM Usuario ORDER BY id DESC');
    res.json(rows);
  } catch (err) { next(err); }
});

// Buscar usuário por id (sem senha)
router.get('/:id', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT id, nome, email, perfil FROM Usuario WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Usuário não encontrado' });
    res.json(rows[0]);
  } catch (err) { next(err); }
});

// Criar usuário (hash da senha)
router.post('/', async (req, res, next) => {
  try {
    const { nome, email, senha, perfil } = req.body;
    if (!nome || !email || !senha || !perfil) return res.status(400).json({ error: 'Campos obrigatórios faltando' });

    // Verifica email unico
    const [exists] = await pool.query('SELECT id FROM Usuario WHERE email = ?', [email]);
    if (exists.length) return res.status(409).json({ error: 'E-mail já cadastrado' });

    const senhaHash = await bcrypt.hash(senha, 10);
    const [result] = await pool.query(
      'INSERT INTO Usuario (nome, email, senha, perfil) VALUES (?, ?, ?, ?)',
      [nome, email, senhaHash, perfil]
    );
    const insertId = result.insertId;
    res.status(201).json({ id: insertId, nome, email, perfil });
  } catch (err) { next(err); }
  await registrarAuditoria("Usuario", "INSERT", resultado.insertId, 1, null);

});

// Atualizar usuário (nome/perfil)
router.put('/:id', async (req, res, next) => {
  try {
    const [antes] = await pool.query("SELECT * FROM Usuario WHERE id = ?", [id]);
    const { nome, perfil } = req.body;
    await pool.query('UPDATE Usuario SET nome = ?, perfil = ? WHERE id = ?', [nome, perfil, req.params.id]);
    res.json({ message: 'Atualizado' });
  } catch (err) { next(err); }
  await registrarAuditoria("Usuario", "UPDATE", id, 1, antes[0]);

});

// Deletar usuário
router.delete('/:id', async (req, res, next) => {
  try {
    const [antes] = await pool.query("SELECT * FROM Usuario WHERE id = ?", [id]);
    await pool.query('DELETE FROM Usuario WHERE id = ?', [req.params.id]);
    res.status(204).send();
  } catch (err) { next(err); }
  await registrarAuditoria("Usuario", "DELETE", id, 1, antes[0]);

});

module.exports = router;
