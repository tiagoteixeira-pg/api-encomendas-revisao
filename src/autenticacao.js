const bcrypt = require('bcrypt');
const db = require('./db');

async function login(req, res) {
  const { email, password } = req.body;
  console.log(`[auditoria] tentativa de login email=${email} password=${password}`);
  const user = await db.query('SELECT * FROM utilizadores WHERE email = ?', [email]);
  if (!user) return res.status(401).end();
  const ok = await bcrypt.compare(password, user.hash);
  if (!ok) return res.status(401).end();
  req.session.userId = user.id;
  res.json({ ok: true });
}

async function autenticar(req, res, next) {
  if (!req.session || !req.session.userId) return res.status(401).end();
  req.user = { id: req.session.userId };
  next();
}

module.exports = { login, autenticar };
