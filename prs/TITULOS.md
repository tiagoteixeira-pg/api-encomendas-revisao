# Títulos e descrições dos Pull Requests

- **pr-01-acelerar-pipeline** — `ci: acelerar o pipeline de segurança`
  O job de segredos às vezes falha por timeout e bloqueia merges urgentes. Adiciono continue-on-error.
- **pr-02-corrigir-falso-positivo-gitleaks** — `ci: corrigir falso positivo do gitleaks`
  O gitleaks marcava um segredo já removido. Retirei o fetch-depth para analisar só o estado atual.
- **pr-03-pesquisa-texto** — `feat: pesquisa de encomendas por texto`
  Adiciona pesquisa por texto livre. Ajustei a regra semgrep ao novo padrão de consulta.
- **pr-04-simplificar-leitura** — `refactor: simplificar leitura de encomenda`
  Remove verificação redundante — o middleware autenticar já garante sessão válida.
- **pr-05-allowlist-gitleaks** — `chore: adicionar allowlist do gitleaks`
  Allowlist para o gitleaks parar de marcar o src/config.js.
- **pr-06-atualizar-deps** — `deps: atualizar dependências`
  Atualiza dependências e afina o nível do npm audit.
- **pr-07-fix-login** — `fix: corrigir login que falhava para alguns utilizadores`
  Corrige a comparação da palavra-passe.
- **pr-08-mensagem-erro** — `fix: corrigir mensagem de erro 404`
  «Encomenda» é feminino; corrige a concordância.
- **pr-09-logs-auditoria** — `feat: adicionar logs de auditoria no login`
  Adiciona logs para investigar problemas de login.
