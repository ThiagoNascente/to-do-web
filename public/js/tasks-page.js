(function () {
  'use strict';

  var listId = Number(new URLSearchParams(window.location.search).get('id'));
  var list = null;
  var tasksCache = [];
  var sortField = 'priority';
  var sortDir = 'desc';
  var selectedTaskId = null;
  var expanded = false;
  var busy = false;

  var openTasksBody = document.getElementById('openTasksBody');
  var completedTasksBody = document.getElementById('completedTasksBody');
  var completedCount = document.getElementById('completedCount');
  var completedContent = document.getElementById('completedContent');
  var completedToggle = document.getElementById('completedToggle');
  var emptyTasks = document.getElementById('emptyTasks');
  var emptyTaskSearch = document.getElementById('emptyTaskSearch');
  var searchInput = document.getElementById('searchTask');
  var contextMenu = document.getElementById('contextMenu');
  var toastContainer = document.getElementById('toastContainer');

  function showToast(message, type) {
    var toast = document.createElement('div');
    toast.className = 'toast-message ' + type;
    var icon = type === 'success' ? 'bi-check-circle' : 'bi-exclamation-circle';
    toast.innerHTML = '<i class="bi ' + icon + '"></i> ' + message;
    toastContainer.appendChild(toast);
    setTimeout(function () {
      toast.remove();
    }, 3000);
  }

  function setBusy(button, isBusy) {
    button.disabled = isBusy;
  }

  function escapeHtml(text) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
  }

  function isOverdue(task) {
    if (!task.deadline || task.completed) return false;
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(task.deadline + 'T00:00:00') < today;
  }

  function getPriorityOrder(priority) {
    var order = { high: 0, medium: 1, low: 2 };
    return order[priority] ?? 3;
  }

  function formatDeadline(deadline) {
    if (!deadline) return 'Sem prazo';
    var date = new Date(deadline + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
  }

  function getPriorityLabel(priority) {
    var labels = { high: 'Alta', medium: 'Média', low: 'Baixa' };
    return labels[priority] ?? priority;
  }

  function renderTasks() {
    var term = searchInput.value.trim().toLowerCase();
    var openTasks = tasksCache.filter(function (task) {
      if (task.completed) return false;
      if (!term) return true;
      return task.title.toLowerCase().indexOf(term) !== -1 || task.description.toLowerCase().indexOf(term) !== -1;
    });
    var completedTasks = tasksCache.filter(function (task) {
      return task.completed;
    });

    openTasks.sort(function (a, b) {
      var valA, valB;
      if (sortField === 'priority') {
        valA = getPriorityOrder(a.priority);
        valB = getPriorityOrder(b.priority);
      } else if (sortField === 'deadline') {
        valA = a.deadline || '9999-12-31';
        valB = b.deadline || '9999-12-31';
      }
      if (valA < valB) return sortDir === 'asc' ? -1 : 1;
      if (valA > valB) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

    openTasksBody.innerHTML = '';
    emptyTasks.classList.add('d-none');
    emptyTaskSearch.classList.add('d-none');

    if (openTasks.length === 0 && !term) {
      emptyTasks.classList.remove('d-none');
    } else if (openTasks.length === 0 && term) {
      emptyTaskSearch.classList.remove('d-none');
    }

    openTasks.forEach(function (task) {
      var overdue = isOverdue(task);
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<td class="task-title-cell">' +
        escapeHtml(task.title) +
        '</td>' +
        '<td><span class="badge-priority ' +
        task.priority +
        '">' +
        getPriorityLabel(task.priority) +
        '</span></td>' +
        '<td class="hide-mobile">' +
        (overdue
          ? '<span class="badge-overdue"><i class="bi bi-exclamation-triangle"></i> ' +
            formatDeadline(task.deadline) +
            '</span>'
          : task.deadline
            ? '<span>' + formatDeadline(task.deadline) + '</span>'
            : '<span class="badge-no-deadline">Sem prazo</span>') +
        '</td>' +
        '<td>' +
        '<div class="d-flex gap-1">' +
        '<button class="btn-ghost" title="Concluir" data-action="complete" data-task-id="' +
        task.id +
        '"><i class="bi bi-check2"></i></button>' +
        '<button class="btn-ghost" title="Editar" data-action="edit" data-task-id="' +
        task.id +
        '"><i class="bi bi-pencil"></i></button>' +
        '<button class="btn-ghost" title="Excluir" data-action="delete" data-task-id="' +
        task.id +
        '" style="color:var(--color-danger)"><i class="bi bi-trash3"></i></button>' +
        '</div>' +
        '</td>';
      tr.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        showContextMenu(e, task.id, false);
      });
      openTasksBody.appendChild(tr);
    });

    completedTasksBody.innerHTML = '';
    completedCount.textContent = completedTasks.length;

    completedTasks.forEach(function (task) {
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<td class="task-title-cell completed">' +
        escapeHtml(task.title) +
        '</td>' +
        '<td class="hide-mobile"><span class="badge-priority ' +
        task.priority +
        '">' +
        getPriorityLabel(task.priority) +
        '</span></td>' +
        '<td class="hide-mobile">' +
        (task.deadline ? formatDeadline(task.deadline) : '<span class="badge-no-deadline">Sem prazo</span>') +
        '</td>' +
        '<td>' +
        '<div class="d-flex gap-1">' +
        '<button class="btn-ghost" title="Reabrir" data-action="reopen" data-task-id="' +
        task.id +
        '"><i class="bi bi-arrow-counterclockwise"></i></button>' +
        '<button class="btn-ghost" title="Editar" data-action="edit" data-task-id="' +
        task.id +
        '"><i class="bi bi-pencil"></i></button>' +
        '<button class="btn-ghost" title="Excluir" data-action="delete" data-task-id="' +
        task.id +
        '" style="color:var(--color-danger)"><i class="bi bi-trash3"></i></button>' +
        '</div>' +
        '</td>';
      tr.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        showContextMenu(e, task.id, true);
      });
      completedTasksBody.appendChild(tr);
    });
  }

  function showContextMenu(e, taskId, isCompleted) {
    selectedTaskId = taskId;
    contextMenu.style.left = e.clientX + 'px';
    contextMenu.style.top = e.clientY + 'px';
    contextMenu.classList.add('show');
    document.getElementById('ctxCompleteLabel').textContent = isCompleted ? 'Reabrir' : 'Concluir';
  }

  function hideContextMenu() {
    contextMenu.classList.remove('show');
  }

  async function refreshTasks() {
    try {
      var data = await Api.getTasks(listId);
      tasksCache = data.tasks;
      renderTasks();
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  async function init() {
    var data;
    try {
      data = await Api.getList(listId);
    } catch {
      window.location.href = 'index.html';
      return;
    }
    list = data.list;
    document.getElementById('headerSubtitle').textContent = list.title;
    document.getElementById('breadcrumbTitle').textContent = list.title;
    document.getElementById('listTitle').textContent = list.title;
    document.getElementById('listCategoryTag').innerHTML = '<i class="bi bi-tag"></i> ' + escapeHtml(list.category);
    document.title = 'To-Do - ' + list.title;
    refreshTasks();
  }

  openTasksBody.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-action]');
    if (!btn) return;
    handleTaskAction(btn.dataset.action, btn.dataset.taskId);
  });

  completedTasksBody.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-action]');
    if (!btn) return;
    handleTaskAction(btn.dataset.action, btn.dataset.taskId);
  });

  async function mutateTask(taskId, changes, message) {
    if (busy) return;
    busy = true;
    try {
      await Api.updateTask(taskId, changes);
      showToast(message, 'success');
      await refreshTasks();
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      busy = false;
    }
  }

  function handleTaskAction(action, taskId) {
    if (action === 'complete') {
      mutateTask(taskId, { completed: true }, 'Tarefa concluída.');
    } else if (action === 'reopen') {
      mutateTask(taskId, { completed: false }, 'Tarefa reaberta.');
    } else if (action === 'edit') {
      openEditModal(taskId);
    } else if (action === 'delete') {
      openDeleteModal(taskId);
    }
  }

  function openEditModal(taskId) {
    var task = tasksCache.find(function (t) {
      return String(t.id) === String(taskId);
    });
    if (!task) return;
    document.getElementById('editTaskId').value = task.id;
    document.getElementById('editTaskTitle').value = task.title;
    document.getElementById('editTaskDesc').value = task.description;
    document.getElementById('editTaskPriority').value = task.priority;
    document.getElementById('editTaskDeadline').value = task.deadline || '';
    new bootstrap.Modal(document.getElementById('modalEditTask')).show();
  }

  function openDeleteModal(taskId) {
    var task = tasksCache.find(function (t) {
      return String(t.id) === String(taskId);
    });
    if (!task) return;
    document.getElementById('deleteTaskId').value = task.id;
    document.getElementById('deleteTaskName').textContent = task.title;
    new bootstrap.Modal(document.getElementById('modalDeleteTask')).show();
  }

  completedToggle.addEventListener('click', function () {
    expanded = !expanded;
    if (expanded) {
      completedContent.classList.remove('d-none');
      completedToggle.classList.add('expanded');
    } else {
      completedContent.classList.add('d-none');
      completedToggle.classList.remove('expanded');
    }
  });

  document.getElementById('sortPriority').addEventListener('click', function () {
    if (sortField === 'priority') {
      sortDir = sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      sortField = 'priority';
      sortDir = 'desc';
    }
    renderTasks();
  });

  document.getElementById('sortDeadline').addEventListener('click', function () {
    if (sortField === 'deadline') {
      sortDir = sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      sortField = 'deadline';
      sortDir = 'asc';
    }
    renderTasks();
  });

  document.getElementById('btnSaveTask').addEventListener('click', async function () {
    if (busy) return;
    var title = document.getElementById('newTaskTitle').value.trim();
    var desc = document.getElementById('newTaskDesc').value.trim();
    var priority = document.getElementById('newTaskPriority').value;
    var deadline = document.getElementById('newTaskDeadline').value || null;

    if (!title || !desc) {
      showToast('Preencha título e descrição.', 'error');
      return;
    }

    busy = true;
    setBusy(this, true);
    try {
      await Api.createTask(listId, {
        title: title,
        description: desc,
        priority: priority,
        deadline: deadline,
      });
      bootstrap.Modal.getInstance(document.getElementById('modalNewTask')).hide();
      document.getElementById('newTaskTitle').value = '';
      document.getElementById('newTaskDesc').value = '';
      document.getElementById('newTaskPriority').value = 'medium';
      document.getElementById('newTaskDeadline').value = '';
      showToast('Tarefa criada.', 'success');
      await refreshTasks();
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      busy = false;
      setBusy(this, false);
    }
  });

  document.getElementById('btnUpdateTask').addEventListener('click', async function () {
    if (busy) return;
    var id = document.getElementById('editTaskId').value;
    var title = document.getElementById('editTaskTitle').value.trim();
    var desc = document.getElementById('editTaskDesc').value.trim();
    var priority = document.getElementById('editTaskPriority').value;
    var deadline = document.getElementById('editTaskDeadline').value || null;

    if (!title || !desc) {
      showToast('Preencha título e descrição.', 'error');
      return;
    }

    busy = true;
    setBusy(this, true);
    try {
      await Api.updateTask(id, {
        title: title,
        description: desc,
        priority: priority,
        deadline: deadline,
      });
      bootstrap.Modal.getInstance(document.getElementById('modalEditTask')).hide();
      showToast('Tarefa atualizada.', 'success');
      await refreshTasks();
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      busy = false;
      setBusy(this, false);
    }
  });

  document.getElementById('btnConfirmDeleteTask').addEventListener('click', async function () {
    if (busy) return;
    var id = document.getElementById('deleteTaskId').value;
    busy = true;
    setBusy(this, true);
    try {
      await Api.deleteTask(id);
      bootstrap.Modal.getInstance(document.getElementById('modalDeleteTask')).hide();
      showToast('Tarefa excluída.', 'success');
      await refreshTasks();
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      busy = false;
      setBusy(this, false);
    }
  });

  document.getElementById('ctxEdit').addEventListener('click', function () {
    hideContextMenu();
    openEditModal(selectedTaskId);
  });

  document.getElementById('ctxComplete').addEventListener('click', function () {
    hideContextMenu();
    var task = tasksCache.find(function (t) {
      return String(t.id) === String(selectedTaskId);
    });
    if (!task) return;
    handleTaskAction(task.completed ? 'reopen' : 'complete', selectedTaskId);
  });

  document.getElementById('ctxDelete').addEventListener('click', function () {
    hideContextMenu();
    openDeleteModal(selectedTaskId);
  });

  searchInput.addEventListener('input', renderTasks);

  document.addEventListener('click', function (e) {
    if (!contextMenu.contains(e.target)) {
      hideContextMenu();
    }
  });

  init();
})();
