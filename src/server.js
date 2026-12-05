const express = require('express');
const session = require('express-session');
const config = require('./config');
const encomendas = require('./routes/encomendas');
const utilizadores = require('./routes/utilizadores');
const { login } = require('./autenticacao');

const app = express();
app.use(express.json());
app.use(session({
  secret: config.jwtSecret || 'dev-only',
  resave: false,
  saveUninitialized: false
}));

app.post('/login', login);
app.use('/encomendas', encomendas);
app.use('/utilizadores', utilizadores);

app.listen(config.port, () => console.log(`API em http://localhost:${config.port}`));
