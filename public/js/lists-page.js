(function () {
  'use strict';

  var selectedListId = null;
  var listsCache = [];
  var busy = false;

  var listsContainer = document.getElementById('listsContainer');
  var archivedContainer = document.getElementById('archivedContainer');
  var archivedSection = document.getElementById('archivedSection');
  var emptyState = document.getElementById('emptyState');
  var emptySearch = document.getElementById('emptySearch');
  var searchInput = document.getElementById('searchList');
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

  async function renderLists() {
    var data;
    try {
      data = await Api.getLists();
    } catch (error) {
      showToast(error.message, 'error');
      return;
    }
    listsCache = data.lists;

    var term = searchInput.value.trim().toLowerCase();
    var matches = function (list) {
      if (!term) return true;
      return list.title.toLowerCase().indexOf(term) !== -1 || list.category.toLowerCase().indexOf(term) !== -1;
    };

    var active = listsCache.filter(function (list) {
      return !list.archived && matches(list);
    });
    var archived = listsCache.filter(function (list) {
      return list.archived && matches(list);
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
      var taskCount = list.openTasksCount;
      var col = document.createElement('div');
      col.className = 'col-12 col-sm-6 col-lg-4';
      col.innerHTML =
        '<div class="card card-clickable list-card" data-list-id="' +
        list.id +
        '">' +
        '<div class="d-flex justify-content-between align-items-start">' +
        '<div>' +
        '<p class="list-title">' +
        escapeHtml(list.title) +
        '</p>' +
        '<p class="list-category"><i class="bi bi-tag"></i> ' +
        escapeHtml(list.category) +
        '</p>' +
        '</div>' +
        '<span class="list-meta">' +
        taskCount +
        ' tarefa' +
        (taskCount !== 1 ? 's' : '') +
        '</span>' +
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
        var col = document.createElement('div');
        col.className = 'col-12 col-sm-6 col-lg-4';
        col.innerHTML =
          '<div class="card list-card" data-list-id="' +
          list.id +
          '" style="opacity: 0.7;">' +
          '<div class="d-flex justify-content-between align-items-start">' +
          '<div>' +
          '<p class="list-title">' +
          escapeHtml(list.title) +
          '</p>' +
          '<p class="list-category"><i class="bi bi-tag"></i> ' +
          escapeHtml(list.category) +
          '</p>' +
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

  function findCachedList(id) {
    return listsCache.find(function (list) {
      return String(list.id) === String(id);
    });
  }

  document.getElementById('btnSaveList').addEventListener('click', async function () {
    if (busy) return;
    var title = document.getElementById('newListTitle').value.trim();
    var category = document.getElementById('newListCategory').value.trim();
    if (!title || !category) {
      showToast('Preencha título e categoria.', 'error');
      return;
    }
    busy = true;
    setBusy(this, true);
    try {
      await Api.createList({ title: title, category: category });
      bootstrap.Modal.getInstance(document.getElementById('modalNewList')).hide();
      document.getElementById('newListTitle').value = '';
      document.getElementById('newListCategory').value = '';
      showToast('Lista criada com sucesso.', 'success');
      renderLists();
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      busy = false;
      setBusy(this, false);
    }
  });

  document.getElementById('ctxEdit').addEventListener('click', function () {
    hideContextMenu();
    var list = findCachedList(selectedListId);
    if (!list) return;
    document.getElementById('editListId').value = list.id;
    document.getElementById('editListTitle').value = list.title;
    document.getElementById('editListCategory').value = list.category;
    new bootstrap.Modal(document.getElementById('modalEditList')).show();
  });

  document.getElementById('ctxArchive').addEventListener('click', async function () {
    hideContextMenu();
    var list = findCachedList(selectedListId);
    if (!list) return;
    try {
      await Api.updateList(list.id, { archived: !list.archived });
      showToast(list.archived ? 'Lista restaurada.' : 'Lista arquivada.', 'success');
      renderLists();
    } catch (error) {
      showToast(error.message, 'error');
    }
  });

  document.getElementById('ctxDelete').addEventListener('click', function () {
    hideContextMenu();
    var list = findCachedList(selectedListId);
    if (!list) return;
    document.getElementById('deleteListId').value = list.id;
    document.getElementById('deleteListName').textContent = list.title;
    new bootstrap.Modal(document.getElementById('modalDeleteList')).show();
  });

  document.getElementById('btnUpdateList').addEventListener('click', async function () {
    if (busy) return;
    var id = document.getElementById('editListId').value;
    var title = document.getElementById('editListTitle').value.trim();
    var category = document.getElementById('editListCategory').value.trim();
    if (!title || !category) {
      showToast('Preencha título e categoria.', 'error');
      return;
    }
    busy = true;
    setBusy(this, true);
    try {
      await Api.updateList(id, { title: title, category: category });
      bootstrap.Modal.getInstance(document.getElementById('modalEditList')).hide();
      showToast('Lista atualizada.', 'success');
      renderLists();
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      busy = false;
      setBusy(this, false);
    }
  });

  document.getElementById('btnConfirmDeleteList').addEventListener('click', async function () {
    if (busy) return;
    var id = document.getElementById('deleteListId').value;
    busy = true;
    setBusy(this, true);
    try {
      await Api.deleteList(id);
      bootstrap.Modal.getInstance(document.getElementById('modalDeleteList')).hide();
      showToast('Lista excluída.', 'success');
      renderLists();
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      busy = false;
      setBusy(this, false);
    }
  });

  searchInput.addEventListener('input', renderLists);

  document.addEventListener('click', function (e) {
    if (!contextMenu.contains(e.target)) {
      hideContextMenu();
    }
  });

  renderLists();
})();
