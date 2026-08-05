(function () {
  let selectedListId = null;
  let sortField = 'priority';
  let sortDir = 'desc';

  const listsContainer = document.getElementById('listsContainer');
  const archivedContainer = document.getElementById('archivedContainer');
  const archivedSection = document.getElementById('archivedSection');
  const emptyState = document.getElementById('emptyState');
  const emptySearch = document.getElementById('emptySearch');
  const searchInput = document.getElementById('searchList');
  const contextMenu = document.getElementById('contextMenu');
  const toastContainer = document.getElementById('toastContainer');

  function showToast(message, type) {
    const toast = document.createElement('div');
    toast.className = 'toast-message ' + type;
    const icon = type === 'success' ? 'bi-check-circle' : 'bi-exclamation-circle';
    toast.innerHTML = '<i class="bi ' + icon + '"></i> ' + message;
    toastContainer.appendChild(toast);
    setTimeout(function () {
      toast.remove();
    }, 3000);
  }

  function renderLists() {
    const term = searchInput.value.trim().toLowerCase();
    const active = MockData.getActiveLists().filter(function (l) {
      if (!term) return true;
      return l.title.toLowerCase().includes(term) || l.category.toLowerCase().includes(term);
    });

    const archived = MockData.getArchivedLists().filter(function (l) {
      if (!term) return true;
      return l.title.toLowerCase().includes(term) || l.category.toLowerCase().includes(term);
    });

    listsContainer.innerHTML = '';
    emptyState.classList.add('d-none');
    emptySearch.classList.add('d-none');

    if (active.length === 0 && !term) {
      emptyState.classList.remove('d-none');
    } else if (active.length === 0 && term) {
      emptySearch.classList.remove('d-none');
    }

    active.forEach(function (list) {
      const taskCount = MockData.getOpenTasks(list.id).length;
      const col = document.createElement('div');
      col.className = 'col-12 col-sm-6 col-lg-4';
      col.innerHTML =
        '<div class="card card-clickable list-card" data-list-id="' + list.id + '">' +
          '<div class="d-flex justify-content-between align-items-start">' +
            '<div>' +
              '<p class="list-title">' + escapeHtml(list.title) + '</p>' +
              '<p class="list-category"><i class="bi bi-tag"></i> ' + escapeHtml(list.category) + '</p>' +
            '</div>' +
            '<span class="list-meta">' + taskCount + ' tarefa' + (taskCount !== 1 ? 's' : '') + '</span>' +
          '</div>' +
        '</div>';
      col.querySelector('.card').addEventListener('click', function () {
        window.location.href = 'list.html?id=' + list.id;
      });
      col.querySelector('.card').addEventListener('contextmenu', function (e) {
        e.preventDefault();
        showContextMenu(e, list.id, false);
      });
      listsContainer.appendChild(col);
    });

    archivedContainer.innerHTML = '';
    if (archived.length > 0) {
      archivedSection.classList.remove('d-none');
      archived.forEach(function (list) {
        const col = document.createElement('div');
        col.className = 'col-12 col-sm-6 col-lg-4';
        col.innerHTML =
          '<div class="card list-card" data-list-id="' + list.id + '" style="opacity: 0.7;">' +
            '<div class="d-flex justify-content-between align-items-start">' +
              '<div>' +
                '<p class="list-title">' + escapeHtml(list.title) + '</p>' +
                '<p class="list-category"><i class="bi bi-tag"></i> ' + escapeHtml(list.category) + '</p>' +
              '</div>' +
              '<span class="list-meta"><i class="bi bi-archive"></i></span>' +
            '</div>' +
          '</div>';
        col.querySelector('.card').addEventListener('contextmenu', function (e) {
          e.preventDefault();
          showContextMenu(e, list.id, true);
        });
        archivedContainer.appendChild(col);
      });
    } else {
      archivedSection.classList.add('d-none');
    }
  }

  function showContextMenu(e, listId, isArchived) {
    selectedListId = listId;
    contextMenu.style.left = e.clientX + 'px';
    contextMenu.style.top = e.clientY + 'px';
    contextMenu.classList.add('show');

    document.getElementById('ctxArchiveLabel').textContent = isArchived ? 'Restaurar' : 'Arquivar';
  }

  function hideContextMenu() {
    contextMenu.classList.remove('show');
  }

  function escapeHtml(text) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
  }

  document.getElementById('btnSaveList').addEventListener('click', function () {
    var title = document.getElementById('newListTitle').value.trim();
    var category = document.getElementById('newListCategory').value.trim();
    if (!title || !category) {
      showToast('Preencha título e categoria.', 'error');
      return;
    }
    var exists = MockData.lists.find(function (l) { return l.title.toLowerCase() === title.toLowerCase(); });
    if (exists) {
      showToast('Já existe uma lista com esse título.', 'error');
      return;
    }
    var newId = String(Date.now());
    MockData.lists.push({
      id: newId,
      title: title,
      category: category,
      archived: false,
      createdAt: new Date().toISOString()
    });
    bootstrap.Modal.getInstance(document.getElementById('modalNewList')).hide();
    document.getElementById('newListTitle').value = '';
    document.getElementById('newListCategory').value = '';
    showToast('Lista criada com sucesso.', 'success');
    renderLists();
  });

  document.getElementById('ctxEdit').addEventListener('click', function () {
    hideContextMenu();
    var list = MockData.getListById(selectedListId);
    if (!list) return;
    document.getElementById('editListId').value = list.id;
    document.getElementById('editListTitle').value = list.title;
    document.getElementById('editListCategory').value = list.category;
    new bootstrap.Modal(document.getElementById('modalEditList')).show();
  });

  document.getElementById('ctxArchive').addEventListener('click', function () {
    hideContextMenu();
    var list = MockData.getListById(selectedListId);
    if (!list) return;
    list.archived = !list.archived;
    showToast(list.archived ? 'Lista arquivada.' : 'Lista restaurada.', 'success');
    renderLists();
  });

  document.getElementById('ctxDelete').addEventListener('click', function () {
    hideContextMenu();
    var list = MockData.getListById(selectedListId);
    if (!list) return;
    document.getElementById('deleteListId').value = list.id;
    document.getElementById('deleteListName').textContent = list.title;
    new bootstrap.Modal(document.getElementById('modalDeleteList')).show();
  });

  document.getElementById('btnUpdateList').addEventListener('click', function () {
    var id = document.getElementById('editListId').value;
    var title = document.getElementById('editListTitle').value.trim();
    var category = document.getElementById('editListCategory').value.trim();
    if (!title || !category) {
      showToast('Preencha título e categoria.', 'error');
      return;
    }
    var list = MockData.getListById(id);
    if (list) {
      list.title = title;
      list.category = category;
    }
    bootstrap.Modal.getInstance(document.getElementById('modalEditList')).hide();
    showToast('Lista atualizada.', 'success');
    renderLists();
  });

  document.getElementById('btnConfirmDeleteList').addEventListener('click', function () {
    var id = document.getElementById('deleteListId').value;
    MockData.lists = MockData.lists.filter(function (l) { return l.id !== id; });
    MockData.tasks = MockData.tasks.filter(function (t) { return t.listId !== id; });
    bootstrap.Modal.getInstance(document.getElementById('modalDeleteList')).hide();
    showToast('Lista excluída.', 'success');
    renderLists();
  });

  searchInput.addEventListener('input', renderLists);

  document.addEventListener('click', function (e) {
    if (!contextMenu.contains(e.target)) {
      hideContextMenu();
    }
  });

  renderLists();
})();
