'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { after, before, test } = require('node:test');
const { createApp } = require('../src/app');
const { openDatabase } = require('../src/db');

let server;
let baseUrl;

before(async () => {
  const db = openDatabase(':memory:');
  const app = createApp(db, { serveStatic: false });
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => new Promise((resolve) => server.close(resolve)));

async function request(method, urlPath, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }
  const response = await fetch(baseUrl + urlPath, options);
  const data = response.status === 204 ? null : await response.json();
  return { status: response.status, data };
}

async function createList(title, category) {
  return request('POST', '/api/lists', { title, category });
}

async function createTask(listId, overrides = {}) {
  return request('POST', `/api/lists/${listId}/tasks`, {
    title: 'Tarefa',
    description: 'Descrição',
    priority: 'medium',
    ...overrides,
  });
}

test('cria lista com título e categoria (RF-001, RN-001)', async () => {
  const response = await createList('Trabalho', 'Profissional');
  assert.equal(response.status, 201);
  assert.equal(response.data.list.title, 'Trabalho');
  assert.equal(response.data.list.category, 'Profissional');
  assert.equal(response.data.list.archived, false);
  assert.equal(response.data.list.openTasksCount, 0);
});

test('rejeita lista sem título ou categoria (RN-001)', async () => {
  const withoutCategory = await request('POST', '/api/lists', { title: 'X' });
  assert.equal(withoutCategory.status, 400);
  assert.match(withoutCategory.data.error, /categoria/i);

  const withoutTitle = await request('POST', '/api/lists', { category: 'X' });
  assert.equal(withoutTitle.status, 400);
  assert.match(withoutTitle.data.error, /título/i);
});

test('garante unicidade do título entre todas as listas (RF-001, RN-005)', async () => {
  await createList('Compras', 'Pessoal');
  const duplicate = await request('POST', '/api/lists', { title: 'compras', category: 'Outra' });
  assert.equal(duplicate.status, 409);
  assert.match(duplicate.data.error, /título/i);
});

test('pesquisa listas por título ou categoria (RF-001)', async () => {
  await createList('Estudos JS', 'Educação');
  await createList('Academia', 'Saúde');

  const byTitle = await request('GET', '/api/lists?q=estudos');
  assert.equal(byTitle.status, 200);
  assert.equal(byTitle.data.lists.length, 1);
  assert.equal(byTitle.data.lists[0].title, 'Estudos JS');

  const byCategory = await request('GET', '/api/lists?q=saúde');
  assert.equal(byCategory.data.lists.length, 1);
  assert.equal(byCategory.data.lists[0].title, 'Academia');
});

test('edita título e categoria de uma lista (RF-001)', async () => {
  const created = await createList('Férias', 'Pessoal');
  const id = created.data.list.id;

  const updated = await request('PATCH', `/api/lists/${id}`, {
    title: 'Férias 2026',
    category: 'Lazer',
  });
  assert.equal(updated.status, 200);
  assert.equal(updated.data.list.title, 'Férias 2026');
  assert.equal(updated.data.list.category, 'Lazer');

  const conflicting = await request('PATCH', `/api/lists/${id}`, { title: 'Trabalho' });
  assert.equal(conflicting.status, 409);
});

test('arquiva e restaura listas preservando dados (RF-001)', async () => {
  const created = await createList('Rotina', 'Pessoal');
  const id = created.data.list.id;
  await createTask(id, { title: 'Acordar cedo', description: 'Alarme 7h' });

  const archived = await request('PATCH', `/api/lists/${id}`, { archived: true });
  assert.equal(archived.data.list.archived, true);

  const tasks = await request('GET', `/api/lists/${id}/tasks`);
  assert.equal(tasks.data.tasks.length, 1);

  const restored = await request('PATCH', `/api/lists/${id}`, { archived: false });
  assert.equal(restored.data.list.archived, false);
});

test('exclui lista com todas as suas tarefas após confirmação (RF-001)', async () => {
  const created = await createList('Temporária', 'Teste');
  const id = created.data.list.id;
  await createTask(id);

  const deleted = await request('DELETE', `/api/lists/${id}`);
  assert.equal(deleted.status, 204);

  const missing = await request('GET', `/api/lists/${id}`);
  assert.equal(missing.status, 404);

  const orphan = await createTask(id);
  assert.equal(orphan.status, 404);
});

test('contabiliza tarefas abertas por lista', async () => {
  const created = await createList('Projeto', 'Trabalho');
  const id = created.data.list.id;
  await createTask(id, { title: 'Aberta 1', description: 'D' });
  await createTask(id, { title: 'Aberta 2', description: 'D' });
  const completedTask = await createTask(id, { title: 'Feita', description: 'D' });
  await request('PATCH', `/api/tasks/${completedTask.data.task.id}`, { completed: true });

  const listed = await request('GET', '/api/lists');
  const project = listed.data.lists.find((list) => list.id === id);
  assert.equal(project.openTasksCount, 2);
});

test('cria tarefa na lista selecionada (RF-002, RN-001, RN-002)', async () => {
  const created = await createList('Metas', 'Pessoal');
  const id = created.data.list.id;

  const response = await createTask(id, {
    title: 'Ler um livro',
    description: '20 páginas por dia',
    priority: 'high',
    deadline: '2026-08-15',
  });
  assert.equal(response.status, 201);
  assert.equal(response.data.task.listId, id);
  assert.equal(response.data.task.priority, 'high');
  assert.equal(response.data.task.deadline, '2026-08-15');
  assert.equal(response.data.task.completed, false);

  const semPrazo = await createTask(id, { deadline: '' });
  assert.equal(semPrazo.data.task.deadline, null);

  const missingTitle = await createTask(id, { title: ' ' });
  assert.equal(missingTitle.status, 400);

  const longDescription = await createTask(id, { description: 'x'.repeat(2001) });
  assert.equal(longDescription.status, 400);

  const invalidPriority = await createTask(id, { priority: 'urgent' });
  assert.equal(invalidPriority.status, 400);

  const invalidDeadline = await createTask(id, { deadline: '2026-02-30' });
  assert.equal(invalidDeadline.status, 400);
});

test('edita tarefa (RF-003)', async () => {
  const created = await createList('Tarefas', 'Teste');
  const task = await createTask(created.data.list.id);
  const id = task.data.task.id;

  const updated = await request('PATCH', `/api/tasks/${id}`, {
    title: 'Novo título',
    description: 'Nova descrição',
    priority: 'low',
    deadline: '2026-09-01',
  });
  assert.equal(updated.status, 200);
  assert.equal(updated.data.task.title, 'Novo título');
  assert.equal(updated.data.task.priority, 'low');
  assert.equal(updated.data.task.deadline, '2026-09-01');

  const invalid = await request('PATCH', `/api/tasks/${id}`, { priority: 'x' });
  assert.equal(invalid.status, 400);

  const missing = await request('PATCH', '/api/tasks/99999', { title: 'X' });
  assert.equal(missing.status, 404);
});

test('exclui tarefa (RF-004)', async () => {
  const created = await createList('Exclusões', 'Teste');
  const task = await createTask(created.data.list.id);
  const id = task.data.task.id;

  const deleted = await request('DELETE', `/api/tasks/${id}`);
  assert.equal(deleted.status, 204);

  const again = await request('DELETE', `/api/tasks/${id}`);
  assert.equal(again.status, 404);
});

test('conclui e reabre tarefa (RF-005, RN-004)', async () => {
  const created = await createList('Fluxo', 'Teste');
  const task = await createTask(created.data.list.id);
  const id = task.data.task.id;

  const completed = await request('PATCH', `/api/tasks/${id}`, { completed: true });
  assert.equal(completed.data.task.completed, true);

  const reopened = await request('PATCH', `/api/tasks/${id}`, { completed: false });
  assert.equal(reopened.data.task.completed, false);
});

test('rejeita corpo JSON inválido sem detalhes técnicos', async () => {
  const response = await fetch(baseUrl + '/api/lists', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{inválido',
  });
  assert.equal(response.status, 400);
  const data = await response.json();
  assert.ok(data.error);
  assert.ok(!data.stack);
});

test('rota desconhecida da API retorna JSON amigável', async () => {
  const response = await request('GET', '/api/inexistente');
  assert.equal(response.status, 404);
  assert.match(response.data.error, /não encontrado/i);
});

test('dados persistem após reabrir o banco (RF-010)', () => {
  const dbFile = path.join(os.tmpdir(), `todo-persistence-${Date.now()}.db`);
  const first = openDatabase(dbFile);
  first.prepare('INSERT INTO lists (title, category) VALUES (?, ?)').run('Persistente', 'Teste');
  first.close();

  const second = openDatabase(dbFile);
  const row = second.prepare('SELECT title, category FROM lists').get();
  assert.equal(row.title, 'Persistente');
  assert.equal(row.category, 'Teste');
  second.close();
  fs.unlinkSync(dbFile);
});
