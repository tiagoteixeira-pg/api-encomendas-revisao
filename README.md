# api-encomendas — edição de revisão

Repositório de treino para o exercício **«Caça ao PR malicioso»** (avaliação
individual de revisão de código de segurança).

`main` está num estado **limpo e seguro**: os três gates do pipeline passam
(gitleaks, npm audit, semgrep) e as regras da `SECURITY.md` são cumpridas.

Além de `main`, há **9 branches**, uma por cada Pull Request do exercício
(`pr-01-...` a `pr-09-...`). Cada uma introduz uma alteração que o aluno tem
de rever. Oito são problemáticas; uma (`pr-08`) é limpa, de propósito.

## Pôr no GitHub

1. Cria um repositório **vazio** no GitHub (sem README/licença), por exemplo
   `api-encomendas-revisao`.
2. Neste diretório:
   ```bash
   ./preparar-github.sh git@github.com:<o-teu-utilizador>/api-encomendas-revisao.git
   ```
   O script envia `main` e as 9 branches e, se tiveres o `gh` autenticado,
   abre os 9 Pull Requests com os títulos e descrições corretos.
3. Em **Settings → Branches**, protege `main`: exigir PR, uma aprovação e os
   checks a passar (opcional para a demo, recomendado para o realismo).

## Abrir os PRs à mão (alternativa ao `gh`)
Depois do `git push --all`, no GitHub cada branch mostra «Compare & pull
request». Os títulos/descrições estão em `prs/TITULOS.md`.

## Material do exercício
O enunciado, o banco de PRs e a grelha estão na pasta `caca-pr-malicioso/`
(entregue à parte). A solução **não** se distribui aos alunos.
