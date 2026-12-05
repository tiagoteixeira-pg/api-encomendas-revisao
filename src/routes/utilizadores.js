const express = require('express');
const router = express.Router();
const { autenticar } = require('../autenticacao');

router.get('/me', autenticar, (req, res) => {
  res.json({ id: req.user.id });
});

module.exports = router;
