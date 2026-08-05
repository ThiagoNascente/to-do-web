const MockData = {
  lists: [
    {
      id: '1',
      title: 'Trabalho',
      category: 'Profissional',
      archived: false,
      createdAt: '2026-07-20T10:00:00'
    },
    {
      id: '2',
      title: 'Compras da semana',
      category: 'Pessoal',
      archived: false,
      createdAt: '2026-07-25T14:30:00'
    },
    {
      id: '3',
      title: 'Estudos JavaScript',
      category: 'Educação',
      archived: false,
      createdAt: '2026-08-01T09:00:00'
    },
    {
      id: '4',
      title: 'Projeto antigo',
      category: 'Arquivo',
      archived: true,
      createdAt: '2026-06-10T08:00:00'
    }
  ],

  tasks: [
    {
      id: '101',
      listId: '1',
      title: 'Preparar apresentação trimestral',
      description: 'Montar slides com resultados do Q2 e projection do Q3.',
      priority: 'high',
      deadline: '2026-08-06',
      completed: false,
      createdAt: '2026-08-01T10:00:00'
    },
    {
      id: '102',
      listId: '1',
      title: 'Revisar código do módulo de autenticação',
      description: 'Verificar a implementação atual e sugerir melhorias de segurança.',
      priority: 'medium',
      deadline: '2026-08-08',
      completed: false,
      createdAt: '2026-08-02T11:00:00'
    },
    {
      id: '103',
      listId: '1',
      title: 'Responder e-mails pendentes',
      description: 'Limpar a caixa de entrada acumulada da semana.',
      priority: 'low',
      deadline: null,
      completed: false,
      createdAt: '2026-08-03T09:00:00'
    },
    {
      id: '104',
      listId: '1',
      title: 'Atualizar documentação da API',
      description: 'Incluir os novos endpoints do módulo de relatórios.',
      priority: 'medium',
      deadline: '2026-07-30',
      completed: false,
      createdAt: '2026-07-28T10:00:00'
    },
    {
      id: '105',
      listId: '1',
      title: 'Enviar relatório mensal',
      description: 'Consolidar dados e enviar para a gestão.',
      priority: 'high',
      deadline: '2026-07-28',
      completed: true,
      createdAt: '2026-07-20T10:00:00'
    },
    {
      id: '201',
      listId: '2',
      title: 'Frutas e verduras',
      description: 'Maçã, banana, espinafre, tomate e cebola.',
      priority: 'medium',
      deadline: '2026-08-05',
      completed: false,
      createdAt: '2026-08-04T18:00:00'
    },
    {
      id: '202',
      listId: '2',
      title: 'Material de limpeza',
      description: 'Detergente, esponja e saco de lixo.',
      priority: 'low',
      deadline: null,
      completed: false,
      createdAt: '2026-08-04T18:05:00'
    },
    {
      id: '203',
      listId: '2',
      title: 'Pão integral',
      description: 'Comprar no mercado do bairro.',
      priority: 'low',
      deadline: '2026-08-05',
      completed: true,
      createdAt: '2026-08-04T18:10:00'
    },
    {
      id: '301',
      listId: '3',
      title: 'Estudar closures',
      description: 'Ler capítulo 4 do livro JavaScript eloquente e fazer os exercícios.',
      priority: 'high',
      deadline: '2026-08-10',
      completed: false,
      createdAt: '2026-08-01T09:00:00'
    },
    {
      id: '302',
      listId: '3',
      title: 'Praticar async/await',
      description: 'Criar pequenos projetos usando Promises e async/await.',
      priority: 'medium',
      deadline: '2026-08-12',
      completed: false,
      createdAt: '2026-08-02T09:00:00'
    },
    {
      id: '303',
      listId: '3',
      title: 'Revisar conceitos de DOM',
      description: 'Revisar manipulação de eventos e seletores.',
      priority: 'low',
      deadline: null,
      completed: false,
      createdAt: '2026-08-03T09:00:00'
    }
  ],

  getActiveLists() {
    return this.lists.filter(l => !l.archived);
  },

  getArchivedLists() {
    return this.lists.filter(l => l.archived);
  },

  getListById(id) {
    return this.lists.find(l => l.id === id);
  },

  getTasksByListId(listId) {
    return this.tasks.filter(t => t.listId === listId);
  },

  getOpenTasks(listId) {
    return this.tasks.filter(t => t.listId === listId && !t.completed);
  },

  getCompletedTasks(listId) {
    return this.tasks.filter(t => t.listId === listId && t.completed);
  },

  isOverdue(task) {
    if (!task.deadline || task.completed) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const deadline = new Date(task.deadline + 'T00:00:00');
    return deadline < today;
  },

  getPriorityOrder(priority) {
    const order = { high: 0, medium: 1, low: 2 };
    return order[priority] ?? 3;
  },

  formatDeadline(deadline) {
    if (!deadline) return 'Sem prazo';
    const date = new Date(deadline + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
  },

  getPriorityLabel(priority) {
    const labels = { high: 'Alta', medium: 'Média', low: 'Baixa' };
    return labels[priority] ?? priority;
  }
};
