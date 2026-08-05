# Guia operacional para agentes

Este arquivo se aplica a todo o repositório. Ele define **como trabalhar**; decisões sobre **o que o produto deve fazer** pertencem exclusivamente ao `docs/REQUIREMENTS.md`.

## Fontes de verdade

Cada arquivo tem uma única responsabilidade:

- `docs/REQUIREMENTS.md`: definição do produto, escopo, regras de negócio e critérios de aceitação.
- `docs/CHECKLIST.md`: estado das tarefas de desenvolvimento.
- `package.json`: comandos executáveis suportados pelo projeto.
- `tests/`: validação objetiva do comportamento e da integridade do harness.
- `README.md`: instruções para pessoas instalarem e utilizarem o projeto, quando existir.
- `docs/concepts/`: referências visuais somente para consulta.

Em caso de divergência, use o arquivo responsável pelo assunto. Não replique requisitos de produto neste guia nem instruções operacionais no `docs/REQUIREMENTS.md`.

## Ordem de leitura

Antes de alterar o projeto:

1. Leia este `AGENTS.md`.
2. Leia o `docs/REQUIREMENTS.md`.
3. Consulte o `docs/CHECKLIST.md`.
4. Leia o `README.md`, se existir.
5. Inspecione o `package.json`, os testes e os arquivos relacionados à tarefa.
6. Quando a tarefa envolver interface ou experiência do usuário, consulte as referências aplicáveis em `docs/concepts/`.

## Escolha e execução de tarefas

- Quando o responsável indicar uma tarefa, ela tem prioridade sobre a ordem do checklist.
- Quando não houver tarefa explícita, selecione o primeiro item pendente e desbloqueado do `docs/CHECKLIST.md`.
- Antes de implementar, identifique os requisitos `RF-*` e as regras `RN-*` relacionados.
- Se uma decisão de produto não estiver definida, registre a dúvida e não transforme uma preferência em requisito.
- Faça apenas as mudanças necessárias para concluir a tarefa atual.
- Preserve mudanças preexistentes que não façam parte da tarefa.
- Não instale dependências sem necessidade demonstrável.

## Regras de implementação

- Mantenha separadas interface, rotas, regras da aplicação, validação e persistência.
- Valide entradas também no servidor; validação do navegador não é suficiente.
- Evite duplicação e funções ou arquivos com responsabilidades demais.
- Não exponha segredos, caminhos locais, detalhes internos ou mensagens técnicas ao usuário.
- Não altere um requisito para fazer uma implementação incompleta parecer correta.
- Mudanças de escopo ou de requisitos exigem solicitação explícita do responsável pelo projeto.
- Ao corrigir um defeito, adicione ou ajuste um teste que reproduza o problema quando isso for viável.

## Proteção de `docs/concepts/`

O conteúdo de `docs/concepts/` é somente para consulta. Sem solicitação explícita do responsável, não crie, edite, renomeie, mova ou exclua itens nesse diretório.

Não incorpore arquivos de `docs/concepts/` como ativos distribuídos pela aplicação sem autorização explícita. A ausência de uma referência visual não autoriza criar novos requisitos e não bloqueia tarefas já especificadas.

## Testes e comandos

Use os scripts do `package.json` como interface oficial. No estado atual do harness:

- `npm run lint`: verifica a sintaxe dos arquivos de teste do harness.
- `npm test`: executa a suíte objetiva.
- `npm run validate`: executa todas as verificações obrigatórias.

À medida que a aplicação crescer, amplie esses scripts para cobrir o código novo sem remover as verificações existentes.

Regras para validação:

- Crie ou atualize testes quando o comportamento mudar.
- Não exclua, ignore ou enfraqueça testes para ocultar falhas.
- Execute `npm run validate` antes de concluir uma tarefa.
- Execute também verificações específicas relevantes, como inicialização da aplicação ou migrações do banco.
- Se um comando não puder ser executado, informe qual foi o impedimento.

## Atualização do checklist

- Use `- [ ]` para tarefa pendente e `- [x]` para tarefa concluída.
- Marque um item como concluído somente depois de implementar e validar todo o seu escopo.
- Não marque itens apenas parcialmente atendidos; divida-os quando necessário.
- Mantenha os identificadores `RF-*` e `RN-*` nos itens para preservar a rastreabilidade.
- Registre trabalho novo no checklist apenas quando ele estiver dentro do escopo aprovado.

## Condições de conclusão

Uma tarefa só está concluída quando:

1. O comportamento implementado atende aos requisitos relacionados.
2. Os testes relevantes existem e passam.
3. `npm run validate` passa, ou qualquer impedimento externo é relatado.
4. A documentação afetada está coerente.
5. O item correspondente do checklist reflete o estado real.

Ao finalizar, informe de forma objetiva o que mudou, os arquivos afetados, as verificações executadas e as limitações restantes.
