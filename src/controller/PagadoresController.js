import pool from '../db.js';

const getPagadores = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM pagador');
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Database query failed' });
  }
};

const getPagadorById = async (req, res) => {
  try {
    const {id} = req.params;
    const sql = 'SELECT * FROM pagador WHERE id_pagador = ?';
    const [rows] = await pool.query(sql, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Pagador not found' });
    }

    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Database query failed' });
  }
};

const createPagador = async (req, res) => {
  try {
    const { nome, email, documento, telefone } = req.body;
    const sql = 'call inserir_pagador(?, ?, ?, ?)';
    const [result] = await pool.query(sql, [nome, email, documento, telefone]);
    res.status(201).json({ id: result.insertId, nome, email, documento, telefone });
  } catch (error) {
    res.status(500).json({ error: 'Database insert failed' });
  }
};

// const updatePagador = async (req, res) => {
//   // Implementation here
// };

const deletePagador = async (req, res) => {
  try {
    const { id } = req.params;
    const sql = 'call deletar_pagador(?)';
    const [result] = await pool.query(sql, id);
    res.status(200).json({ message: 'Pagador deleted successfully', result });
  } catch (error) {
    res.status(500).json({ error: 'Database delete failed' });
  }
};

export default {
  getPagadores, getPagadorById, createPagador, deletePagador
};