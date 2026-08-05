'use strict';

const PRIORITIES = ['low', 'medium', 'high'];
const MAX_DESCRIPTION_LENGTH = 2000;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function textOrEmpty(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function isMissing(value) {
  return typeof value !== 'string' || value.trim() === '';
}

function validateList(input) {
  const errors = [];
  const title = textOrEmpty(input.title);
  const category = textOrEmpty(input.category);
  const archived = input.archived;

  if (isMissing(input.title)) errors.push('Informe o título da lista.');
  if (isMissing(input.category)) errors.push('Informe a categoria da lista.');
  if (archived !== undefined && typeof archived !== 'boolean') {
    errors.push('O estado de arquivamento é inválido.');
  }

  return { errors, value: { title, category, archived } };
}

function isRealDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(`${value}T00:00:00`);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function validateDeadline(value) {
  if (value === undefined || value === null || value === '') return null;
  if (typeof value !== 'string' || !ISO_DATE.test(value)) return undefined;
  if (!isRealDate(value)) return undefined;
  return value;
}

function validateTask(input) {
  const errors = [];
  const title = textOrEmpty(input.title);
  const description = textOrEmpty(input.description);
  const priority = input.priority;
  const deadline = validateDeadline(input.deadline);
  const completed = input.completed;

  if (isMissing(input.title)) errors.push('Informe o título da tarefa.');
  if (isMissing(input.description)) errors.push('Informe a descrição da tarefa.');
  if (description.length > MAX_DESCRIPTION_LENGTH) {
    errors.push('A descrição deve ter no máximo 2.000 caracteres.');
  }
  if (!PRIORITIES.includes(priority)) errors.push('Prioridade inválida.');
  if (deadline === undefined) errors.push('Data de vencimento inválida.');
  if (completed !== undefined && typeof completed !== 'boolean') {
    errors.push('O estado de conclusão é inválido.');
  }

  return { errors, value: { title, description, priority, deadline, completed } };
}

module.exports = {
  PRIORITIES,
  MAX_DESCRIPTION_LENGTH,
  validateList,
  validateTask,
};
