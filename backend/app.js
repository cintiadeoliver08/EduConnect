// app.js
const express = require('express');
const dotenv = require('dotenv');
dotenv.config();

const usuariosRouter = require('./routes/usuarios');
const cursosRouter = require('./routes/cursos');
const matriculasRouter = require('./routes/matriculas');
const auditoriaRouter = require('./routes/auditoria');

const app = express();
app.use(express.json());

const cors = require("cors");
app.use(cors());

app.get('/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

app.use('/usuarios', usuariosRouter);
app.use('/cursos', cursosRouter);
app.use('/matriculas', matriculasRouter);
app.use('/auditoria', auditoriaRouter);

// Error handler simples
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Erro interno' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server rodando na porta ${port}`));
