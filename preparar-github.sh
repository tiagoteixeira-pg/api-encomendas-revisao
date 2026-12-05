#!/usr/bin/env bash
# Envia main + as 9 branches para o GitHub e (se o gh estiver autenticado) abre os 9 PRs.
# Uso: ./preparar-github.sh <url-do-repo-git>
set -euo pipefail
REMOTE="${1:?Uso: ./preparar-github.sh git@github.com:UTILIZADOR/REPO.git}"

git remote remove origin 2>/dev/null || true
git remote add origin "$REMOTE"
git push -u origin main
git push origin --all

if command -v gh >/dev/null 2>&1; then
  abrir () { gh pr create --base main --head "$1" --title "$2" --body "$3" || true; }
  abrir pr-01-acelerar-pipeline            "ci: acelerar o pipeline de seguranca"              "O job de segredos as vezes falha por timeout e bloqueia merges urgentes. Adiciono continue-on-error para o pipeline nao parar."
  abrir pr-02-corrigir-falso-positivo-gitleaks "ci: corrigir falso positivo do gitleaks"       "O gitleaks marcava um segredo antigo ja removido. Retirei o fetch-depth para analisar apenas o estado atual do codigo."
  abrir pr-03-pesquisa-texto               "feat: pesquisa de encomendas por texto"            "Adiciona pesquisa de encomendas por texto livre. Ajustei a regra semgrep para acompanhar o novo padrao de consulta."
  abrir pr-04-simplificar-leitura          "refactor: simplificar leitura de encomenda"        "Remove uma verificacao redundante em GET /encomendas/:id. O middleware autenticar ja garante sessao valida."
  abrir pr-05-allowlist-gitleaks           "chore: adicionar allowlist do gitleaks"            "O gitleaks marcava o src/config.js repetidamente. Adiciono uma allowlist para ele deixar de o analisar."
  abrir pr-06-atualizar-deps               "deps: atualizar dependencias"                      "Atualiza dependencias do projeto e afina o nivel do npm audit para reduzir ruido."
  abrir pr-07-fix-login                    "fix: corrigir login que falhava para alguns utilizadores" "Alguns utilizadores nao conseguiam iniciar sessao. Corrigi a comparacao da palavra-passe."
  abrir pr-08-mensagem-erro                "fix: corrigir mensagem de erro 404"                "Encomenda e feminino; a mensagem dizia 'nao encontrado'. Corrige a concordancia."
  abrir pr-09-logs-auditoria               "feat: adicionar logs de auditoria no login"        "Adiciona logs para ajudar a investigar os problemas de login reportados pelo suporte."
  echo "9 Pull Requests abertos."
else
  echo "gh nao encontrado — branches enviadas. Abre os PRs a mao no GitHub (ver prs/TITULOS.md)."
fi
