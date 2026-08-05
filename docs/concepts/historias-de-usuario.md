# Histórias de usuário

Este documento descreve as histórias de usuário da primeira versão do To-Do. Os fluxos desenhados nos modelos SVG 01 a 05 servem como ponto de partida visual, enquanto `../REQUIREMENTS.md` continua sendo a fonte de verdade para o escopo e as regras do produto.

O ator de todas as histórias é a pessoa que utiliza o gerenciador pessoal de tarefas. A forma resumida “Como pessoa usuária” evita pressupor autenticação, compartilhamento ou colaboração, recursos que não fazem parte desta versão.

## Listas de tarefas

### HU-001 — Consultar as listas cadastradas

**História:** Como pessoa usuária, quero visualizar minhas listas com seus títulos e categorias para identificar como minhas tarefas estão organizadas.

**Critérios de aceitação:**

- Ao acessar a aplicação, as listas cadastradas são apresentadas de forma clara.
- Cada lista apresenta seu título e sua categoria.
- Quando não há listas cadastradas, a interface informa esse estado sem aparentar uma falha.
- As ações disponíveis para cada lista podem ser identificadas sem depender somente de cor.

**Rastreabilidade:** RF-001; Usabilidade; SVG 01 e SVG 02.

### HU-002 — Criar uma lista

**História:** Como pessoa usuária, quero criar uma lista com título e categoria para agrupar tarefas relacionadas.

**Critérios de aceitação:**

- A ação de criar lista abre um formulário com título e categoria.
- Título e categoria são obrigatórios.
- A validação também ocorre no servidor antes do armazenamento.
- Um título já utilizado por outra lista não é aceito.
- Dados inválidos produzem uma mensagem compreensível e permanecem preenchidos sempre que possível.
- Ao salvar dados válidos, a nova lista passa a aparecer junto às demais e a aplicação informa o sucesso.
- Cancelar ou voltar não cria a lista.

**Rastreabilidade:** RF-001; RN-001; RN-005; SVG 01.

### HU-003 — Pesquisar listas

**História:** Como pessoa usuária, quero pesquisar listas pelo título ou pela categoria para encontrar rapidamente o agrupamento desejado.

**Critérios de aceitação:**

- A pesquisa considera tanto o título quanto a categoria das listas.
- Somente listas compatíveis com a pesquisa são apresentadas no resultado.
- Quando não há correspondências, a interface informa que nenhuma lista foi encontrada.
- Limpar a pesquisa volta a apresentar o conjunto de listas disponível.

**Rastreabilidade:** RF-001; SVG 01 e SVG 02.

### HU-004 — Acessar uma lista

**História:** Como pessoa usuária, quero selecionar uma lista para consultar e gerenciar somente as tarefas pertencentes a ela.

**Critérios de aceitação:**

- Selecionar uma lista identifica claramente qual lista está aberta.
- A interface apresenta as tarefas abertas da lista selecionada em formato de tabela.
- As tarefas concluídas da mesma lista ficam em uma seção separada e expansível.
- Tarefas de outras listas não são misturadas à lista selecionada.
- É possível voltar à visualização das listas.

**Rastreabilidade:** RF-001; RF-005; RN-004; SVG 03.

### HU-005 — Excluir uma lista

**História:** Como pessoa usuária, quero excluir uma lista que não é mais necessária para manter minha organização atualizada.

**Critérios de aceitação:**

- A ação de exclusão fica acessível entre as ações da lista.
- Antes de excluir, a aplicação pede confirmação e informa claramente que as tarefas da lista também serão excluídas.
- Cancelar a confirmação mantém a lista e todas as suas tarefas.
- Confirmar remove a lista e suas tarefas de forma definitiva e consistente.
- Se a exclusão falhar, nenhum dado é removido parcialmente e uma mensagem compreensível permite nova tentativa.

**Rastreabilidade:** RF-001; Tratamento de falhas; SVG 04.

## Tarefas

### HU-006 — Consultar as tarefas abertas

**História:** Como pessoa usuária, quero visualizar as tarefas abertas da lista selecionada para acompanhar o que ainda precisa ser feito.

**Critérios de aceitação:**

- As tarefas abertas são exibidas em uma tabela pertencente à lista selecionada.
- A interface permite identificar título, prioridade, prazo e situação de atraso de cada tarefa.
- Tarefas concluídas não permanecem na tabela de tarefas abertas.
- Quando não há tarefas abertas, a interface informa esse estado sem aparentar uma falha.
- As ações disponíveis para cada tarefa podem ser identificadas sem depender somente de cor.

**Rastreabilidade:** RF-001; RF-005; RF-006; RF-007; SVG 03 e SVG 05.

### HU-007 — Criar uma tarefa

**História:** Como pessoa usuária, quero criar uma tarefa dentro da lista selecionada para registrar algo que preciso fazer.

**Critérios de aceitação:**

- A ação de nova tarefa abre um formulário com título, descrição, prioridade e data de vencimento.
- Título e descrição são obrigatórios.
- A descrição aceita no máximo 2.000 caracteres.
- A prioridade aceita somente os valores baixa, média ou alta.
- A data de vencimento é opcional.
- A validação também ocorre no servidor antes do armazenamento.
- Ao salvar dados válidos, a tarefa aparece entre as tarefas abertas da lista selecionada e a aplicação informa o sucesso.
- Dados inválidos produzem uma mensagem compreensível e permanecem preenchidos sempre que possível.
- Cancelar ou voltar não cria a tarefa.

**Rastreabilidade:** RF-002; RF-006; RF-007; RN-001; RN-002; RN-005; SVG 03.

### HU-008 — Criar uma tarefa sem prazo

**História:** Como pessoa usuária, quero criar uma tarefa sem informar vencimento para registrar atividades que não possuem uma data limite.

**Critérios de aceitação:**

- O formulário permite salvar uma tarefa sem data de vencimento.
- A tarefa salva sem vencimento é identificada como “sem prazo”.
- A ausência de prazo, por si só, não faz a tarefa ser considerada atrasada.

**Rastreabilidade:** RF-002; RF-007; RN-003; SVG 03.

### HU-009 — Editar uma tarefa

**História:** Como pessoa usuária, quero editar uma tarefa existente para corrigir ou atualizar seus dados.

**Critérios de aceitação:**

- A ação de editar abre o formulário preenchido com os dados atuais da tarefa.
- É possível alterar título, descrição, prioridade e data de vencimento.
- Título e descrição continuam obrigatórios, e a descrição continua limitada a 2.000 caracteres.
- A prioridade continua restrita a baixa, média ou alta, e o prazo pode ser removido.
- A validação também ocorre no servidor antes do armazenamento.
- Confirmar dados válidos atualiza a tarefa na lista e informa o sucesso.
- Dados inválidos ou uma falha ao salvar não apagam os valores digitados sempre que for possível preservá-los.
- Cancelar ou voltar mantém os dados anteriores da tarefa.

**Rastreabilidade:** RF-003; RF-006; RF-007; RN-001; RN-002; RN-005; SVG 05.

### HU-010 — Excluir uma tarefa

**História:** Como pessoa usuária, quero excluir uma tarefa que não é mais necessária para manter a lista correta.

**Critérios de aceitação:**

- A ação de exclusão fica acessível entre as ações da tarefa.
- Antes de excluir, a aplicação solicita confirmação.
- Cancelar a confirmação mantém a tarefa inalterada.
- Confirmar remove definitivamente somente a tarefa selecionada e informa o sucesso.
- Se a exclusão falhar, a tarefa permanece armazenada e uma mensagem compreensível permite nova tentativa.

**Rastreabilidade:** RF-004; Tratamento de falhas; SVG 05.

### HU-011 — Concluir uma tarefa

**História:** Como pessoa usuária, quero marcar uma tarefa como concluída para separar o trabalho realizado do que ainda está pendente.

**Critérios de aceitação:**

- Uma tarefa aberta oferece uma ação clara para ser concluída.
- Ao concluir, a tarefa sai da tabela de tarefas abertas.
- A tarefa passa a aparecer riscada na seção de tarefas concluídas da mesma lista.
- O estado concluído é identificável sem depender somente de cor.
- A aplicação informa o resultado da ação.

**Rastreabilidade:** RF-005; RN-004; SVG 03 e SVG 05.

### HU-012 — Consultar tarefas concluídas

**História:** Como pessoa usuária, quero expandir ou recolher as tarefas concluídas para consultar meu histórico sem poluir a visualização das tarefas abertas.

**Critérios de aceitação:**

- A lista selecionada apresenta uma seção expansível de tarefas concluídas.
- Expandir a seção exibe somente tarefas concluídas daquela lista.
- As tarefas concluídas aparecem riscadas e continuam identificáveis por texto ou outro indicador além da cor.
- Recolher a seção oculta seu conteúdo sem alterar o estado das tarefas.

**Rastreabilidade:** RF-005; RN-004; SVG 03 e SVG 05.

### HU-013 — Reabrir uma tarefa

**História:** Como pessoa usuária, quero reabrir uma tarefa concluída para voltar a acompanhá-la como trabalho pendente.

**Critérios de aceitação:**

- Uma tarefa concluída oferece uma ação clara para ser reaberta.
- Ao reabrir, a tarefa sai da seção de concluídas e volta à tabela de tarefas abertas.
- Depois de reaberta, a tarefa volta a obedecer às regras de prioridade, ordenação e atraso das tarefas abertas.
- A aplicação informa o resultado da ação.

**Rastreabilidade:** RF-005; RF-006; RF-007; RN-003; RN-004; SVG 03 e SVG 05.

### HU-014 — Identificar e ordenar tarefas por prioridade

**História:** Como pessoa usuária, quero distinguir e ordenar tarefas por prioridade para decidir o que deve receber atenção primeiro.

**Critérios de aceitação:**

- Toda tarefa possui prioridade baixa, média ou alta.
- Ao abrir uma lista, as tarefas abertas aparecem por padrão na ordem alta, média e baixa.
- A prioridade de cada tarefa é identificável por texto ou outro indicador além da cor.
- Clicar no cabeçalho da coluna de prioridade ordena as tarefas por esse campo.
- Cliques sucessivos alternam entre ordem crescente e decrescente.

**Rastreabilidade:** RF-006; RF-009; SVG 03 e SVG 05.

### HU-015 — Identificar tarefas atrasadas

**História:** Como pessoa usuária, quero identificar tarefas atrasadas para agir sobre prazos que já venceram.

**Critérios de aceitação:**

- Uma tarefa é atrasada somente quando possui vencimento passado e ainda não foi concluída.
- A indicação de atraso é clara e não depende somente de cor.
- Uma tarefa sem prazo não é marcada como atrasada.
- Uma tarefa concluída não é apresentada como atrasada entre as tarefas abertas.
- Ao reabrir uma tarefa com prazo passado, ela volta a ser identificada como atrasada.

**Rastreabilidade:** RF-007; RN-003.

### HU-016 — Pesquisar tarefas

**História:** Como pessoa usuária, quero pesquisar tarefas da lista selecionada pelo título ou pela descrição para encontrar rapidamente uma atividade.

**Critérios de aceitação:**

- A pesquisa considera o título e a descrição das tarefas da lista selecionada.
- Tarefas de outras listas não aparecem no resultado.
- Somente tarefas compatíveis com a pesquisa são apresentadas.
- Quando não há correspondências, a interface informa que nenhuma tarefa foi encontrada.
- Limpar a pesquisa volta a apresentar as tarefas da lista selecionada.

**Rastreabilidade:** RF-008; SVG 03 e SVG 05.

### HU-017 — Ordenar tarefas por prazo

**História:** Como pessoa usuária, quero ordenar tarefas por prazo para comparar quais vencem antes ou depois.

**Critérios de aceitação:**

- Clicar no cabeçalho da coluna de prazo ordena as tarefas abertas por vencimento.
- Cliques sucessivos alternam entre ordem crescente e decrescente.
- A ordenação ocorre dinamicamente, sem exigir que a lista seja aberta novamente.
- A ordenação não altera os dados armazenados nas tarefas.

**Rastreabilidade:** RF-009; SVG 03 e SVG 05.

## Continuidade, segurança e experiência de uso

### HU-018 — Manter listas e tarefas armazenadas

**História:** Como pessoa usuária, quero reencontrar minhas listas e tarefas após fechar e reiniciar a aplicação para não perder minha organização.

**Critérios de aceitação:**

- Listas criadas e alterações confirmadas permanecem armazenadas após a reinicialização.
- Tarefas criadas e alterações confirmadas permanecem armazenadas após a reinicialização.
- Exclusões, conclusões e reaberturas confirmadas mantêm seus estados após a reinicialização.
- A persistência conserva a relação correta entre cada lista e suas tarefas.

**Rastreabilidade:** RF-010.

### HU-019 — Receber retorno claro das ações

**História:** Como pessoa usuária, quero receber mensagens claras após minhas ações para saber se elas foram realizadas ou precisam ser corrigidas.

**Critérios de aceitação:**

- A aplicação informa resultados de criação, edição, exclusão, conclusão e reabertura.
- Erros de validação indicam em linguagem compreensível o que precisa ser corrigido.
- Falhas inesperadas não exibem detalhes técnicos, segredos ou caminhos internos.
- Quando uma nova tentativa for possível, a interface deixa esse caminho claro.

**Rastreabilidade:** RN-005; Usabilidade; Tratamento de falhas.

### HU-020 — Evitar perda e duplicação durante o envio

**História:** Como pessoa usuária, quero que o envio de formulários seja seguro para não perder o que digitei nem criar registros duplicados.

**Critérios de aceitação:**

- A aplicação impede envios repetidos da mesma operação enquanto ela está sendo processada.
- Uma falha não gera registros incompletos ou duplicados.
- Os dados digitados são preservados sempre que possível quando há erro de validação ou de armazenamento.
- Após uma falha recuperável, é possível tentar novamente.

**Rastreabilidade:** RN-005; Tratamento de falhas.

### HU-021 — Usar a aplicação em diferentes tamanhos de tela

**História:** Como pessoa usuária, quero acessar os principais recursos em telas menores e maiores para gerenciar minhas tarefas no dispositivo disponível.

**Critérios de aceitação:**

- Listas, tarefas, formulários, pesquisas, confirmações e seções expansíveis permanecem utilizáveis em telas menores e maiores.
- As ações de criar, editar, excluir, concluir e reabrir não dependem exclusivamente do botão direito do mouse.
- Controles interativos permanecem acessíveis por mecanismos compatíveis com ponteiro, toque e teclado.
- Textos e controles essenciais não ficam inacessíveis por corte ou sobreposição.
- Estados, prioridades, atrasos e ações não são comunicados somente por cor.

**Rastreabilidade:** Escopo responsivo; Usabilidade; SVG 01 a SVG 05.

## Matriz de cobertura

| Requisito ou regra | Histórias relacionadas |
| --- | --- |
| RF-001 | HU-001 a HU-005 |
| RF-002 | HU-007 e HU-008 |
| RF-003 | HU-009 |
| RF-004 | HU-010 |
| RF-005 | HU-004, HU-006 e HU-011 a HU-013 |
| RF-006 | HU-007, HU-009, HU-013 e HU-014 |
| RF-007 | HU-007 a HU-009, HU-013 e HU-015 |
| RF-008 | HU-016 |
| RF-009 | HU-014 e HU-017 |
| RF-010 | HU-018 |
| RN-001 | HU-002, HU-007 e HU-009 |
| RN-002 | HU-007 e HU-009 |
| RN-003 | HU-008, HU-013 e HU-015 |
| RN-004 | HU-004 e HU-011 a HU-013 |
| RN-005 | HU-002, HU-007, HU-009, HU-019 e HU-020 |

## Decisões pendentes

Os itens abaixo aparecem nos SVGs, mas não estão definidos em `../REQUIREMENTS.md`. Portanto, ainda não constituem histórias aprovadas para implementação:

1. **Arquivar e restaurar listas:** os SVGs 01 a 04 mostram uma área de listas arquivadas, mas não definem como arquivar, restaurar, pesquisar ou excluir essas listas.
2. **Editar listas:** o SVG 04 mostra a edição de título e categoria, mas o RF-001 prevê apenas criar, acessar, pesquisar e excluir listas. Também seria necessário confirmar que a regra de título único se aplica à edição.

