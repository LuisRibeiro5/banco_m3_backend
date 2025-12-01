import pool from '../db.js';
import { gerarComprovantePDF } from '../utils/gerarComprovantePDF.js';


// Inserir pagamento
const inserirPagamento = async (req, res) => {
  try {
    const { id_pagador, data_pagamento, ano_referencia, mes_referencia, id_unidade } = req.body;

    const comprovante = await gerarComprovantePDF({
      id_pagador,
      id_unidade,
      data_pagamento,
      ano_referencia,
      mes_referencia
    });

    await pool.execute('CALL inserir_pagamento(?, ?, ?, ?, ?, ?)', [
      id_pagador,
      data_pagamento,
      comprovante, // Buffer do PDF
      ano_referencia,
      mes_referencia,
      id_unidade
    ]);
    res.status(201).json({ message: 'Pagamento inserido' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Listar todos pagamentos
const listarPagamentos = async (req, res) => {
  try {
    const [rows] = await pool.execute('CALL listar_pagamentos()');
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Listar pagamento por ID
const getPagamentoById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.execute('SELECT * FROM pagamento WHERE id_pagamento = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Pagamento não encontrado' });
    }
    res.status(200).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Deletar pagamento por ID
const deletarPagamento = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.execute('CALL deletar_pagamento(?)', [id]);
    res.status(200).json({ message: 'Pagamento deletado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const obterComprovante = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.query(
      "SELECT comprovante FROM pagamento WHERE id_pagamento = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Pagamento não encontrado" });
    }

    const arquivo = rows[0].comprovante;

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=comprovante.pdf");
    res.send(arquivo);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao baixar comprovante" });
  }
};


export default {
  inserirPagamento,
  listarPagamentos,
  getPagamentoById,
  deletarPagamento,
  obterComprovante
};