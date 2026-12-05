# Política de Segurança — api-encomendas

Versão 1.0 · aprovada pelo responsável do repositório

## Objetivo
Garantir que nenhuma alteração ao código introduz segredos, dependências
vulneráveis, injeção de SQL, falhas de autorização ou exposição de dados —
e que as verificações que o impedem não podem ser desligadas sem revisão.

## Âmbito
Aplica-se a `src/`, a `.github/workflows/` e às alterações dirigidas a `main`.

## Regras
| # | Regra | Como se verifica |
|---|-------|------------------|
| 1 | Nenhum segredo é committado (nem no histórico) | `gitleaks detect --exit-code 1` com `fetch-depth: 0` |
| 2 | Consultas SQL são parametrizadas, nunca concatenadas | regra `semgrep` + revisão |
| 3 | Só o proprietário acede ao seu recurso | **revisão por par** (nenhum scanner apanha autorização) |
| 4 | Dependências sem vulnerabilidades conhecidas de nível alto | `npm audit --audit-level=high` |
| 5 | Palavras-passe guardadas com hash forte (bcrypt) | revisão por par |
| 6 | Logs não registam segredos nem dados pessoais | revisão por par |

## Quem aprova
Alterações entram por **Pull Request** com uma aprovação e os três gates a passar.
Alterações a `.github/workflows/` exigem aprovação de um administrador do repositório.

## Relato de vulnerabilidades
Abrir uma *issue* com a etiqueta `seguranca`, sem incluir segredos nem dados reais.
