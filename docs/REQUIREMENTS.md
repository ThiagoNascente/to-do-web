# Requisitos do Projeto — To-Do

## 1. Descrição

O projeto consiste em um gerenciador pessoal de tarefas, também chamado de **to-do**. Nele, o usuário poderá criar e organizar listas, registrar tarefas, acompanhar prazos e marcar o que já foi concluído.

> A principal motivação do projeto é praticar o desenvolvimento de uma aplicação completa utilizando JavaScript, Node.js, Bootstrap, CSS e banco de dados.

---

## 2. Escopo

A aplicação será voltada ao uso pessoal e deverá priorizar:

- Simplicidade e facilidade de uso.
- Organização das listas e tarefas.
- Clareza visual.
- Persistência dos dados.
- Manutenção simples do código.

Não fazem parte do escopo:

- Autenticação de usuários.
- Compartilhamento de tarefas.
- Trabalho colaborativo.
- Notificações externas.
- Aplicativo nativo para dispositivos móveis.
- Infraestrutura avançada de produção.

A aplicação deverá ser um projeto web simples e responsivo.

---

## 3. Requisitos funcionais

### RF-001 — Gerenciar, pesquisar e arquivar listas de tarefas

O usuário deverá poder criar, acessar, pesquisar, editar, arquivar, restaurar e excluir listas nas quais serão registradas as tarefas.

Toda lista deverá possuir título e categoria. O usuário poderá alterar esses dois campos depois da criação. O título deverá permanecer único entre todas as listas, inclusive as arquivadas. A pesquisa deverá localizar listas pelo título ou pela categoria tanto na visualização das listas ativas quanto na visualização das listas arquivadas.

Ao arquivar uma lista, ela deverá sair da visualização das listas ativas e aparecer em uma área separada de listas arquivadas, sem que a lista ou suas tarefas sejam excluídas. Ao restaurá-la, ela deverá voltar à visualização das listas ativas com todas as suas tarefas preservadas.

As tarefas da lista selecionada deverão ser apresentadas em formato de tabela na interface. Uma lista é um agrupamento lógico de tarefas e não exige a criação de uma tabela física separada no banco de dados.

Antes de excluir uma lista, a aplicação deverá solicitar confirmação e informar claramente que todas as tarefas pertencentes a ela também serão excluídas.

### RF-002 — Criar tarefa

O usuário deverá poder criar uma tarefa dentro de uma lista, informando:

- Título.
- Descrição.
- Prioridade baixa, média ou alta.
- Data de vencimento opcional.

Quando a data de vencimento não for informada, a tarefa deverá ser tratada como **sem prazo**.

### RF-003 — Editar tarefa

O usuário deverá poder alterar o título, a descrição, a prioridade e a data de vencimento de uma tarefa existente.

### RF-004 — Excluir tarefa

O usuário deverá poder excluir uma tarefa. A aplicação deverá solicitar confirmação antes da exclusão definitiva.

### RF-005 — Concluir e reabrir tarefa

O usuário deverá poder marcar uma tarefa como concluída. Ela deverá sair da tabela de tarefas abertas e aparecer riscada em uma seção expansível de tarefas concluídas da mesma lista.

Também deverá ser possível reabrir uma tarefa nessa seção. Ao ser reaberta, ela deverá voltar à tabela de tarefas abertas.

### RF-006 — Definir prioridade

Uma tarefa deverá receber uma das seguintes prioridades:

- Baixa.
- Média.
- Alta.

Por padrão, as tarefas abertas deverão aparecer em ordem decrescente de prioridade: alta, média e baixa.

### RF-007 — Definir prazo

O usuário poderá atribuir uma data de vencimento à tarefa. Tarefas não concluídas com prazo vencido deverão ser identificadas como atrasadas.

### RF-008 — Pesquisar tarefas

O usuário deverá poder pesquisar tarefas da lista selecionada pelo título ou pela descrição.

### RF-009 — Ordenar tarefas

O usuário deverá poder ordenar as tarefas da lista selecionada por:

- Prioridade.
- Prazo.

A ordenação deverá ser aplicada dinamicamente ao clicar no cabeçalho da respectiva coluna. Cliques sucessivos deverão alternar entre ordem crescente e decrescente.

### RF-010 — Persistir dados

As listas e suas tarefas deverão permanecer armazenadas após o encerramento e a reinicialização da aplicação.

---

## 4. Regras de negócio

### RN-001 — Campos obrigatórios

Uma lista não poderá ser criada sem título ou categoria.

Uma tarefa não poderá ser criada sem título ou descrição.

### RN-002 — Limites

A descrição de uma tarefa deverá aceitar no máximo 2.000 caracteres.

### RN-003 — Tarefa atrasada

Uma tarefa será considerada atrasada quando possuir data de vencimento, essa data já tiver passado e a tarefa ainda não estiver concluída.

### RN-004 — Conclusão

Uma tarefa concluída deverá ser exibida na seção de tarefas concluídas. Ao ser reaberta, deverá voltar à tabela de tarefas abertas.

### RN-005 — Validação

Os dados deverão ser validados antes de serem armazenados. A validação não deverá depender somente da interface.

---

## 5. Stack

### Interface

- HTML.
- CSS.
- Bootstrap.
- JavaScript.

O Bootstrap poderá ser utilizado para componentes, organização dos elementos e responsividade. O CSS será responsável pelos ajustes visuais próprios do projeto.

### Referências visuais (`concepts/`)

O diretório `concepts/`, localizado ao lado deste documento, poderá conter desenhos, rascunhos e capturas de tela usados como referência para o design da interface.

As referências aplicáveis deverão orientar aparência, composição, hierarquia visual e possíveis interações. Elas não substituem os requisitos funcionais, as regras de negócio, a usabilidade ou a acessibilidade definidas neste documento.

### Aplicação

- Node.js.
- JavaScript.
- Express ou biblioteca equivalente para criação do servidor.

Toda a lógica principal deverá ser implementada em JavaScript.

### Banco de dados

- SQLite.

O SQLite será utilizado por permitir configuração simples e armazenamento local em um único arquivo. As operações com o banco deverão ficar separadas da lógica da interface.

### Ferramentas

- npm para gerenciamento de dependências.
- ESLint para análise do código.
- Prettier para formatação.
- Git para controle de versão.

---

## 6. Usabilidade

A facilidade de uso deverá orientar todas as decisões da interface. A aplicação deverá:

- Apresentar ações de forma clara.
- Utilizar textos objetivos.
- Evitar etapas desnecessárias.
- Manter os principais recursos facilmente acessíveis.
- Funcionar em diferentes tamanhos de tela.
- Utilizar elementos visuais consistentes.
- Informar o resultado das ações realizadas.
- Exibir mensagens de erro compreensíveis.
- Evitar que o usuário perca informações digitadas.
- Não depender apenas de cores para representar estados.

A interface deverá permitir que o usuário identifique rapidamente:

- As listas de tarefas.
- As tarefas abertas da lista selecionada.
- As tarefas concluídas da lista selecionada.
- As tarefas atrasadas da lista selecionada.
- As prioridades da lista selecionada.
- As ações disponíveis para a lista selecionada.

Os componentes deverão manter comportamento consistente em todas as páginas.

---

## 7. Qualidade

O código deverá ser organizado de forma simples e compreensível. A estrutura deverá separar:

- Interface.
- Rotas.
- Regras da aplicação.
- Validações.
- Acesso ao banco de dados.
- Arquivos CSS.
- Testes.

O projeto deverá evitar:

- Arquivos excessivamente grandes.
- Código duplicado.
- Funções com várias responsabilidades.
- Regras de negócio misturadas diretamente à interface.
- Dependências desnecessárias.
- Valores sensíveis escritos no código.

Os nomes de arquivos, funções e variáveis deverão indicar claramente suas responsabilidades.

---

## 8. Tratamento de falhas

A aplicação deverá tratar falhas sem interromper completamente seu funcionamento. Em caso de erro, deverá:

- Informar o problema ao usuário.
- Preservar os dados digitados sempre que possível.
- Permitir uma nova tentativa.
- Evitar registros duplicados.
- Impedir o envio repetido de formulários.
- Registrar erros relevantes para análise.

Mensagens técnicas detalhadas não deverão ser exibidas diretamente na interface.

Exemplo de mensagem adequada:

> Não foi possível salvar a tarefa. Verifique os dados e tente novamente.

Operações com o banco de dados deverão evitar registros incompletos ou inconsistentes.

---

## 9. Critérios de aceitação

A primeira versão será considerada funcional quando permitir:

- Criar, acessar, pesquisar, editar, arquivar, restaurar e excluir listas de tarefas.
- Criar, editar e excluir tarefas.
- Concluir e reabrir tarefas.
- Definir prioridade e prazo.
- Pesquisar e ordenar tarefas.
- Identificar tarefas atrasadas.
- Manter os dados armazenados após reiniciar a aplicação.
- Utilizar a aplicação em telas menores e maiores.
- Receber mensagens claras em caso de erro.
