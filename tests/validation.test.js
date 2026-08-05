'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { validateList, validateTask } = require('../src/validation');

test('lista exige título e categoria (RN-001)', () => {
  const empty = validateList({});
  assert.equal(empty.errors.length, 2);

  const missingTitle = validateList({ category: 'Pessoal' });
  assert.deepEqual(missingTitle.errors, ['Informe o título da lista.']);

  const blankCategory = validateList({ title: 'Compras', category: '   ' });
  assert.deepEqual(blankCategory.errors, ['Informe a categoria da lista.']);

  const valid = validateList({ title: '  Compras  ', category: ' Pessoal ' });
  assert.deepEqual(valid.errors, []);
  assert.deepEqual(valid.value, { title: 'Compras', category: 'Pessoal', archived: undefined });
});

test('lista valida o estado de arquivamento', () => {
  const result = validateList({ title: 'X', category: 'Y', archived: 'yes' });
  assert.deepEqual(result.errors, ['O estado de arquivamento é inválido.']);
  assert.deepEqual(validateList({ title: 'X', category: 'Y', archived: true }).errors, []);
});

test('tarefa exige título e descrição (RN-001)', () => {
  const empty = validateTask({});
  assert.equal(empty.errors.length, 3);

  const missingDescription = validateTask({ title: 'Tarefa' });
  assert.ok(missingDescription.errors.includes('Informe a descrição da tarefa.'));

  const blankTitle = validateTask({ title: '   ', description: 'Descrição' });
  assert.ok(blankTitle.errors.includes('Informe o título da tarefa.'));
});

test('descrição da tarefa aceita no máximo 2.000 caracteres (RN-002)', () => {
  const result = validateTask({
    title: 'Tarefa',
    description: 'a'.repeat(2001),
    priority: 'low',
  });
  assert.ok(result.errors.includes('A descrição deve ter no máximo 2.000 caracteres.'));

  const valid = validateTask({
    title: 'Tarefa',
    description: 'a'.repeat(2000),
    priority: 'low',
  });
  assert.deepEqual(valid.errors, []);
});

test('tarefa valida prioridade, prazo e conclusão', () => {
  const invalidPriority = validateTask({
    title: 'Tarefa',
    description: 'Descrição',
    priority: 'urgent',
  });
  assert.ok(invalidPriority.errors.includes('Prioridade inválida.'));

  const invalidDeadline = validateTask({
    title: 'Tarefa',
    description: 'Descrição',
    priority: 'low',
    deadline: '2026-13-45',
  });
  assert.ok(invalidDeadline.errors.includes('Data de vencimento inválida.'));

  const invalidCompleted = validateTask({
    title: 'Tarefa',
    description: 'Descrição',
    priority: 'low',
    completed: 1,
  });
  assert.ok(invalidCompleted.errors.includes('O estado de conclusão é inválido.'));
});

test('prazo vazio é normalizado como sem prazo', () => {
  const result = validateTask({
    title: 'Tarefa',
    description: 'Descrição',
    priority: 'medium',
    deadline: '',
  });
  assert.deepEqual(result.errors, []);
  assert.equal(result.value.deadline, null);
});

test('validação normaliza espaços e mantém prazo válido', () => {
  const result = validateTask({
    title: '  Tarefa  ',
    description: '  Descrição  ',
    priority: 'high',
    deadline: '2026-08-10',
  });
  assert.deepEqual(result.errors, []);
  assert.equal(result.value.title, 'Tarefa');
  assert.equal(result.value.description, 'Descrição');
  assert.equal(result.value.deadline, '2026-08-10');
});
