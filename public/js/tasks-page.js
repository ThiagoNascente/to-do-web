(function () {
  var params = new URLSearchParams(window.location.search);
  var listId = params.get('id');
  var list = MockData.getListById(listId);

  if (!list) {
    window.location.href = 'index.html';
    return;
  }

  var sortField = 'priority';
  var sortDir = 'desc';
  var selectedTaskId = null;
  var expanded = false;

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

  document.getElementById('headerSubtitle').textContent = list.title;
  document.getElementById('breadcrumbTitle').textContent = list.title;
  document.getElementById('listTitle').textContent = list.title;
  document.getElementById('listCategoryTag').innerHTML = '<i class="bi bi-tag"></i> ' + escapeHtml(list.category);
  document.title = 'To-Do - ' + list.title;

  function showToast(message, type) {
    var toast = document.createElement('div');
    toast.className = 'toast-message ' + type;
    var icon = type === 'success' ? 'bi-check-circle' : 'bi-exclamation-circle';
    toast.innerHTML = '<i class="bi ' + icon + '"></i> ' + message;
    toastContainer.appendChild(toast);
    setTimeout(function () { toast.remove(); }, 3000);
  }

  function escapeHtml(text) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
  }

  function renderTasks() {
    var term = searchInput.value.trim().toLowerCase();
    var openTasks = MockData.getOpenTasks(listId).filter(function (t) {
      if (!term) return true;
      return t.title.toLowerCase().includes(term) || t.description.toLowerCase().includes(term);
    });
    var completedTasks = MockData.getCompletedTasks(listId);

    openTasks.sort(function (a, b) {
      var valA, valB;
      if (sortField === 'priority') {
        valA = MockData.getPriorityOrder(a.priority);
        valB = MockData.getPriorityOrder(b.priority);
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
      var overdue = MockData.isOverdue(task);
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<td class="task-title-cell">' + escapeHtml(task.title) + '</td>' +
        '<td><span class="badge-priority ' + task.priority + '">' + MockData.getPriorityLabel(task.priority) + '</span></td>' +
        '<td class="hide-mobile">' +
          (overdue
            ? '<span class="badge-overdue"><i class="bi bi-exclamation-triangle"></i> ' + MockData.formatDeadline(task.deadline) + '</span>'
            : (task.deadline
              ? '<span>' + MockData.formatDeadline(task.deadline) + '</span>'
              : '<span class="badge-no-deadline">Sem prazo</span>')) +
        '</td>' +
        '<td>' +
          '<div class="d-flex gap-1">' +
            '<button class="btn-ghost" title="Concluir" data-action="complete" data-task-id="' + task.id + '"><i class="bi bi-check2"></i></button>' +
            '<button class="btn-ghost" title="Editar" data-action="edit" data-task-id="' + task.id + '"><i class="bi bi-pencil"></i></button>' +
            '<button class="btn-ghost" title="Excluir" data-action="delete" data-task-id="' + task.id + '" style="color:var(--color-danger)"><i class="bi bi-trash3"></i></button>' +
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
        '<td class="task-title-cell completed">' + escapeHtml(task.title) + '</td>' +
        '<td class="hide-mobile"><span class="badge-priority ' + task.priority + '">' + MockData.getPriorityLabel(task.priority) + '</span></td>' +
        '<td class="hide-mobile">' + (task.deadline ? MockData.formatDeadline(task.deadline) : '<span class="badge-no-deadline">Sem prazo</span>') + '</td>' +
        '<td>' +
          '<div class="d-flex gap-1">' +
            '<button class="btn-ghost" title="Reabrir" data-action="reopen" data-task-id="' + task.id + '"><i class="bi bi-arrow-counterclockwise"></i></button>' +
            '<button class="btn-ghost" title="Editar" data-action="edit" data-task-id="' + task.id + '"><i class="bi bi-pencil"></i></button>' +
            '<button class="btn-ghost" title="Excluir" data-action="delete" data-task-id="' + task.id + '" style="color:var(--color-danger)"><i class="bi bi-trash3"></i></button>' +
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

  openTasksBody.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-action]');
    if (!btn) return;
    var action = btn.dataset.action;
    var taskId = btn.dataset.taskId;
    handleTaskAction(action, taskId);
  });

  completedTasksBody.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-action]');
    if (!btn) return;
    var action = btn.dataset.action;
    var taskId = btn.dataset.taskId;
    handleTaskAction(action, taskId);
  });

  function handleTaskAction(action, taskId) {
    if (action === 'complete') {
      var task = MockData.tasks.find(function (t) { return t.id === taskId; });
      if (task) {
        task.completed = true;
        showToast('Tarefa concluída.', 'success');
        renderTasks();
      }
    } else if (action === 'reopen') {
      var task = MockData.tasks.find(function (t) { return t.id === taskId; });
      if (task) {
        task.completed = false;
        showToast('Tarefa reaberta.', 'success');
        renderTasks();
      }
    } else if (action === 'edit') {
      openEditModal(taskId);
    } else if (action === 'delete') {
      openDeleteModal(taskId);
    }
  }

  function openEditModal(taskId) {
    var task = MockData.tasks.find(function (t) { return t.id === taskId; });
    if (!task) return;
    document.getElementById('editTaskId').value = task.id;
    document.getElementById('editTaskTitle').value = task.title;
    document.getElementById('editTaskDesc').value = task.description;
    document.getElementById('editTaskPriority').value = task.priority;
    document.getElementById('editTaskDeadline').value = task.deadline || '';
    new bootstrap.Modal(document.getElementById('modalEditTask')).show();
  }

  function openDeleteModal(taskId) {
    var task = MockData.tasks.find(function (t) { return t.id === taskId; });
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

  document.getElementById('btnSaveTask').addEventListener('click', function () {
    var title = document.getElementById('newTaskTitle').value.trim();
    var desc = document.getElementById('newTaskDesc').value.trim();
    var priority = document.getElementById('newTaskPriority').value;
    var deadline = document.getElementById('newTaskDeadline').value || null;

    if (!title || !desc) {
      showToast('Preencha título e descrição.', 'error');
      return;
    }

    MockData.tasks.push({
      id: String(Date.now()),
      listId: listId,
      title: title,
      description: desc,
      priority: priority,
      deadline: deadline,
      completed: false,
      createdAt: new Date().toISOString()
    });

    bootstrap.Modal.getInstance(document.getElementById('modalNewTask')).hide();
    document.getElementById('newTaskTitle').value = '';
    document.getElementById('newTaskDesc').value = '';
    document.getElementById('newTaskPriority').value = 'medium';
    document.getElementById('newTaskDeadline').value = '';
    showToast('Tarefa criada.', 'success');
    renderTasks();
  });

  document.getElementById('btnUpdateTask').addEventListener('click', function () {
    var id = document.getElementById('editTaskId').value;
    var title = document.getElementById('editTaskTitle').value.trim();
    var desc = document.getElementById('editTaskDesc').value.trim();
    var priority = document.getElementById('editTaskPriority').value;
    var deadline = document.getElementById('editTaskDeadline').value || null;

    if (!title || !desc) {
      showToast('Preencha título e descrição.', 'error');
      return;
    }

    var task = MockData.tasks.find(function (t) { return t.id === id; });
    if (task) {
      task.title = title;
      task.description = desc;
      task.priority = priority;
      task.deadline = deadline;
    }

    bootstrap.Modal.getInstance(document.getElementById('modalEditTask')).hide();
    showToast('Tarefa atualizada.', 'success');
    renderTasks();
  });

  document.getElementById('btnConfirmDeleteTask').addEventListener('click', function () {
    var id = document.getElementById('deleteTaskId').value;
    MockData.tasks = MockData.tasks.filter(function (t) { return t.id !== id; });
    bootstrap.Modal.getInstance(document.getElementById('modalDeleteTask')).hide();
    showToast('Tarefa excluída.', 'success');
    renderTasks();
  });

  document.getElementById('ctxEdit').addEventListener('click', function () {
    hideContextMenu();
    openEditModal(selectedTaskId);
  });

  document.getElementById('ctxComplete').addEventListener('click', function () {
    hideContextMenu();
    handleTaskAction(
      MockData.tasks.find(function (t) { return t.id === selectedTaskId; }).completed ? 'reopen' : 'complete',
      selectedTaskId
    );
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

  renderTasks();
})();
