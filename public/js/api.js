'use strict';

const Api = {
  async request(method, url, body) {
    const options = { method, headers: {} };
    if (body !== undefined) {
      options.headers['Content-Type'] = 'application/json';
      options.body = JSON.stringify(body);
    }
    const response = await fetch(url, options);
    if (response.status === 204) return null;
    const data = await response.json().catch(() => null);
    if (!response.ok) {
      const message = data && data.error ? data.error : 'Não foi possível concluir a operação. Tente novamente.';
      throw new Error(message);
    }
    return data;
  },

  getLists() {
    return this.request('GET', '/api/lists');
  },

  getList(id) {
    return this.request('GET', '/api/lists/' + id);
  },

  createList(payload) {
    return this.request('POST', '/api/lists', payload);
  },

  updateList(id, payload) {
    return this.request('PATCH', '/api/lists/' + id, payload);
  },

  deleteList(id) {
    return this.request('DELETE', '/api/lists/' + id);
  },

  getTasks(listId) {
    return this.request('GET', '/api/lists/' + listId + '/tasks');
  },

  createTask(listId, payload) {
    return this.request('POST', '/api/lists/' + listId + '/tasks', payload);
  },

  updateTask(id, payload) {
    return this.request('PATCH', '/api/tasks/' + id, payload);
  },

  deleteTask(id) {
    return this.request('DELETE', '/api/tasks/' + id);
  },
};
