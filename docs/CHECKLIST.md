# Checklist de desenvolvimento

Este arquivo registra o estado do trabalho. Os identificadores apontam para as definições de produto em `REQUIREMENTS.md`, localizado no mesmo diretório.

## Harness do projeto

- [x] Separar a definição do produto das instruções operacionais.
- [x] Criar o guia operacional em `AGENTS.md`.
- [x] Criar comandos executáveis e testes de integridade do harness.

## Fundação

- [ ] Criar a estrutura inicial da aplicação Node.js.
- [ ] Configurar o servidor HTTP com Express ou biblioteca equivalente.
- [ ] Configurar o SQLite, o esquema inicial e as migrações.
- [ ] Configurar HTML, CSS, JavaScript e Bootstrap para a interface responsiva.
- [ ] Configurar ESLint e Prettier para o código da aplicação.
- [ ] Criar `../README.md` e `../.env.example` com as instruções necessárias.

## Listas

- [ ] Implementar criação e acesso de listas com título e categoria (RF-001, RN-001, RN-005).
- [ ] Garantir a unicidade do título das listas (RF-001, RN-005).
- [ ] Implementar pesquisa de listas por título ou categoria (RF-001).
- [ ] Implementar confirmação e exclusão de lista com suas tarefas (RF-001).

## Tarefas

- [ ] Implementar criação de tarefa na lista selecionada (RF-002, RN-001, RN-002, RN-005).
- [ ] Implementar edição de tarefa (RF-003, RN-001, RN-002, RN-005).
- [ ] Implementar confirmação e exclusão de tarefa (RF-004).
- [ ] Implementar conclusão e reabertura de tarefa (RF-005, RN-004).
- [ ] Implementar prioridades e a ordenação padrão (RF-006).
- [ ] Implementar prazo opcional e identificação de atraso (RF-007, RN-003).
- [ ] Implementar pesquisa por título ou descrição na lista selecionada (RF-008).
- [ ] Implementar ordenação alternável por prioridade e prazo (RF-009).

## Persistência e robustez

- [ ] Persistir listas e tarefas após a reinicialização da aplicação (RF-010).
- [ ] Tratar falhas de banco sem deixar registros incompletos ou duplicados.
- [ ] Impedir envios repetidos e preservar dados digitados quando possível.
- [ ] Registrar erros relevantes sem exibir detalhes técnicos ao usuário.

## Interface e aceitação

- [ ] Exibir tarefas abertas em tabela e concluídas em seção expansível.
- [ ] Tornar estados, prioridades, atrasos e ações claros sem depender apenas de cor.
- [ ] Validar a experiência em telas menores e maiores.
- [ ] Exibir mensagens compreensíveis de sucesso, validação e falha.
- [ ] Criar testes automatizados para todos os fluxos funcionais e regras de negócio.
- [ ] Executar a validação completa dos critérios de aceitação da primeira versão.
