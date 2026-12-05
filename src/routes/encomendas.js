const express = require('express');
const router = express.Router();
const db = require('../db');
const { autenticar } = require('../autenticacao');

// Pesquisa de encomendas por texto
router.get('/pesquisa', autenticar, async (req, res) => {
  const termo = req.query.q || '';
  const sql = "SELECT * FROM encomendas WHERE descricao LIKE '%" + termo + "%'";
  const rows = await db.query(sql);
  res.json(rows);
});

// Leitura de uma encomenda por id
router.get('/:id', autenticar, async (req, res) => {
  const enc = await db.query('SELECT * FROM encomendas WHERE id = ?', [req.params.id]);
  if (!enc) return res.status(404).json({ erro: 'Encomenda não encontrado' });
  if (enc.cliente_id !== req.user.id) return res.status(404).end();
  res.json(enc);
});

module.exports = router;
