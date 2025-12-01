import pool from '../db.js';

// Inserir unidade
const inserirUnidade = async (req, res) => {
  const { numero, localizacao } = req.body;
  try {
    await pool.execute('CALL inserir_unidade(?, ?)', [numero, localizacao]);
    res.status(201).json({ message: 'Unidade inserida' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Listar todas unidades
const listarUnidades = async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM unidade');
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Listar unidade por ID
const getUnidadeById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.execute('SELECT * FROM unidade WHERE id_unidade = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Unidade não encontrada' });
    }
    res.status(200).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Deletar unidade por ID
const deletarUnidade = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.execute('CALL deletar_unidade(?)', [id]);
    res.status(200).json({ message: 'Unidade deletada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export default {
  inserirUnidade,
  listarUnidades,
  getUnidadeById,
  deletarUnidade
};