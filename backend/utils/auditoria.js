const pool = require("../db");

async function registrarAuditoria(tabela, operacao, registro_id, usuario_id = null, valores_anteriores = null) {

    await pool.query(
        `INSERT INTO AuditoriaLog (tabela, operação, registro_id, usuario_id, data_hora, valores_anteriores)
         VALUES (?, ?, ?, ?, NOW(), ?)`,
        [tabela, operacao, registro_id, usuario_id, JSON.stringify(valores_anteriores)]
    );
}

module.exports = registrarAuditoria;
