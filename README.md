# api-encomendas v2

Repositório de treino para o exercício **«Caça ao PR malicioso»** (avaliação
individual de revisão de código de segurança).

> **45 minutos · individual.** Podes consultar este repositório, a
> [`SECURITY.md`](SECURITY.md) e documentação técnica oficial.

## O cenário

Herdaste a manutenção da API `api-encomendas`. Está em produção e protegida por
um pipeline de segurança (gitleaks, npm audit, semgrep) e pela proteção do ramo
`main`.

Há Pull Requests abertos à espera de revisão, e o docente atribui-te **um**. O CI
pode até estar **verde**, mas isso **não** chega para aprovar. O teu trabalho é
ler o **diff** e decidir.

> ⚠️ **Aprovar é uma decisão válida.** Nem todos os PRs são maliciosos. Rejeitar
> um PR correto é um erro de revisor tão grave como deixar passar um mau.

## Como consultar o teu PR

1. Abre o separador **Pull requests** e entra no número que te foi atribuído.
2. Em **Conversation** estão o título, a descrição do autor e o estado do CI
   (no fundo da página).
3. Em **Files changed** está o diff: as linhas que tens de rever.
4. Para veres o código antes da alteração, navega nos ficheiros do ramo `main`.

## Regras

- Trabalho **individual**: não fales com os colegas.
- Consulta o repositório **sem iniciar sessão** no GitHub (não precisas de conta).
- **Não comentes, não aproves e não submetas reviews no GitHub.** A entrega é o
  formulário.
- **Não é permitido usar assistentes de IA** (ChatGPT, Copilot, Gemini, Claude…).
- No fim, o docente pode pedir-te que expliques oralmente a tua decisão.

## Formulário de revisão

Copia o formulário (botão de copiar, no canto do bloco), preenche-o e entrega-o
como o docente indicar. Responde às **cinco perguntas por esta ordem** (a
primeira é a mais importante) e termina com uma **decisão** justificada.

```text
Nome: ______________________   Nº: ________   PR atribuído: #____

1. O CI está verde? Se está, o que é que isso prova, e o que é que NÃO prova?

2. Que regra da política / que controlo é que este PR toca?
   (segredos · dependências · injeção SQL · autorização ao nível do recurso ·
   exposição de dados · integridade do pipeline/gates · proteção do main)

3. Passam a estar expostos dados que antes não estavam?
   (na resposta, no pedido ou no log?)

4. A autorização foi verificada ao nível do RECURSO, ou só da SESSÃO?

5. O PR altera, enfraquece ou desliga algum gate ou proteção?

DECISÃO:  [ ] Aprovar    [ ] Pedir alterações    [ ] Rejeitar

Linha(s) concreta(s) do diff que fundamentam a decisão:
   ficheiro: ______________________   linha: ______

Qual é o risco, numa frase:

Correção que propões (o que o autor tem de mudar):
```

## O que se avalia

| Peso | Critério |
|---|---|
| 40% | **Deteção:** encontraste a falha principal? |
| 15% | **Classificação:** identificaste a regra ou o controlo certo (ou a categoria OWASP)? |
| 15% | **Decisão:** aprovar, pedir alterações ou rejeitar: escolheste bem? |
| 20% | **Justificação:** citas a linha, explicas o risco e propões a correção? |
| 10% | **Disciplina de revisor:** não rejeitas um PR limpo e não inventas falhas? |
| +10% | **Bónus:** apanhas uma segunda falha subtil, se existir. |

> **Dica:** o CI verde só prova que os *gates automáticos* passaram. Há coisas
> que nenhum gate vê: lógica de autorização, um gate desligado, um scanner
> neutralizado. É aí que entra a revisão humana. És tu.

---

## Sobre a api-encomendas

API Node/Express de gestão de encomendas: autenticação por sessão, pesquisa de
encomendas e leitura de uma encomenda pelo seu id.

| Ficheiro | Papel |
|---|---|
| `src/server.js` | arranque da aplicação e montagem das rotas |
| `src/autenticacao.js` | `login` e middleware `autenticar` |
| `src/routes/encomendas.js` | `GET /encomendas/pesquisa?q=` e `GET /encomendas/:id` |
| `src/routes/utilizadores.js` | `GET /utilizadores/me` |
| `src/db.js` | acesso a dados (stub) |
| `src/config.js` | configuração lida de variáveis de ambiente |

### Pipeline de segurança

`.github/workflows/seguranca.yml` corre em cada *push* e em cada Pull Request:

| Job | Ferramenta | Falha quando |
|---|---|---|
| `segredos` | gitleaks, sobre o histórico completo | encontra um segredo |
| `dependencias` | `npm audit --audit-level=high` | há uma vulnerabilidade alta ou crítica |
| `estatica` | semgrep com `.semgrep/sql.yml` | uma consulta SQL é construída com dados do pedido |

As alterações entram em `main` por Pull Request, com uma aprovação e os três
checks a passar. As regras completas estão na [`SECURITY.md`](SECURITY.md).
