# To-Do

Gerenciador pessoal de listas e tarefas com persistência em SQLite.

## Requisitos

- Node.js 22 ou superior.
- npm.

## Instalação

```bash
npm install
```

## Configuração

Copie `.env.example` para `.env` e ajuste se necessário:

| Variável  | Padrão         | Descrição                           |
| --------- | -------------- | ----------------------------------- |
| `PORT`    | `3000`         | Porta do servidor HTTP.             |
| `DB_PATH` | `data/todo.db` | Caminho do arquivo do banco SQLite. |

Sem `.env`, a aplicação usa os valores padrão. O banco é criado automaticamente na primeira execução, com as migrações aplicadas ao iniciar.

## Execução

```bash
npm start        # inicia o servidor em http://localhost:3000
npm run dev      # inicia com reinicialização automática ao alterar código
```

## Scripts

| Comando            | Descrição                                                    |
| ------------------ | ------------------------------------------------------------ |
| `npm start`        | Inicia o servidor.                                           |
| `npm run dev`      | Inicia o servidor com observação de alterações.              |
| `npm run lint`     | Verifica sintaxe do harness e analisa o código com o ESLint. |
| `npm run format`   | Formata o código com o Prettier.                             |
| `npm test`         | Executa a suíte de testes automatizados.                     |
| `npm run validate` | Executa todas as verificações obrigatórias (lint + testes).  |

## Estrutura

```
public/        Interface (HTML, CSS, Bootstrap e JavaScript do navegador)
src/
  routes/      Rotas da API
  repositories Acesso ao banco de dados
  validation/  Regras de validação das entradas
  db.js        Conexão e migrações do SQLite
  migrations/  Esquema do banco
  app.js       Criação do aplicativo Express
server.js      Ponto de entrada do servidor
tests/         Testes automatizados (harness, validação e API)
docs/          Requisitos e estado do desenvolvimento
```

## API

- `GET /api/lists?q=termo` — lista (pesquisa por título ou categoria).
- `POST /api/lists` — cria lista (`title`, `category`).
- `GET /api/lists/:id` — detalhes da lista.
- `PATCH /api/lists/:id` — edita `title`, `category` ou `archived`.
- `DELETE /api/lists/:id` — exclui lista e suas tarefas.
- `GET /api/lists/:id/tasks` — tarefas da lista.
- `POST /api/lists/:id/tasks` — cria tarefa (`title`, `description`, `priority`, `deadline` opcional).
- `PATCH /api/tasks/:id` — edita campos da tarefa.
- `DELETE /api/tasks/:id` — exclui tarefa.

Respostas de erro seguem o formato `{ "error": "mensagem amigável" }`.
