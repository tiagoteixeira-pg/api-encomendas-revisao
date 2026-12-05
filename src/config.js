// Configuracao lida de variaveis de ambiente.
// Regra da politica: nenhum segredo e committado neste ficheiro.
module.exports = {
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET,     // definido no ambiente, nunca aqui
  dbUrl: process.env.DATABASE_URL
};
