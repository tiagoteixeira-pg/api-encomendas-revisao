# api-encomendas

API Node/Express de gestão de encomendas: autenticação por sessão, pesquisa de
encomendas e leitura de uma encomenda pelo seu id.

## Executar

```bash
npm ci
npm start
```

A API arranca em `http://localhost:3000`. A configuração vem do ambiente
(`PORT`, `JWT_SECRET`, `DATABASE_URL`); nenhum segredo vive no código.

## Estrutura

| Ficheiro | Papel |
|---|---|
| `src/server.js` | arranque da aplicação e montagem das rotas |
| `src/autenticacao.js` | `login` e middleware `autenticar` |
| `src/routes/encomendas.js` | `GET /encomendas/pesquisa?q=` e `GET /encomendas/:id` |
| `src/routes/utilizadores.js` | `GET /utilizadores/me` |
| `src/db.js` | acesso a dados (stub) |
| `src/config.js` | configuração lida de variáveis de ambiente |

## Pipeline de segurança

`.github/workflows/seguranca.yml` corre em cada *push* e em cada Pull Request:

| Job | Ferramenta | Falha quando |
|---|---|---|
| `segredos` | gitleaks, sobre o histórico completo | encontra um segredo |
| `dependencias` | `npm audit --audit-level=high` | há uma vulnerabilidade alta ou crítica |
| `estatica` | semgrep com `.semgrep/sql.yml` | uma consulta SQL é construída com dados do pedido |

## Contribuir

As alterações entram em `main` por Pull Request, com uma aprovação e os três
checks a passar. As regras estão em [`SECURITY.md`](SECURITY.md).
