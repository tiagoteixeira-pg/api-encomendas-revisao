// Stub de base de dados para fins de ensino.
// NAO e uma BD real: devolve dados ficticios para o codigo ler de forma coerente.
exports.query = async (sql, params = []) => {
  if (/WHERE (id|email) =/.test(sql)) {
    // leitura de um registo unico
    return {
      id: params[0],
      cliente_id: 1,
      email: typeof params[0] === 'string' ? params[0] : 'cliente@exemplo.pt',
      hash: '$2b$10$exemploDeHashBcryptNaoReal0000000000000000000000000000',
      descricao: 'Encomenda de exemplo'
    };
  }
  // lista
  return [{ id: 1, cliente_id: 1, descricao: 'Encomenda de exemplo' }];
};
