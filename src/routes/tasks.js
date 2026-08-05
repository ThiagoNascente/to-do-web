'use strict';

const express = require('express');
const { validateTask } = require('../validation');
const listsRepository = require('../repositories/lists');
const tasksRepository = require('../repositories/tasks');

function mergeTaskInput(existing, body) {
  return {
    title: typeof body.title === 'string' ? body.title : existing.title,
    description: typeof body.description === 'string' ? body.description : existing.description,
    priority: body.priority !== undefined ? body.priority : existing.priority,
    deadline: body.deadline !== undefined ? body.deadline : existing.deadline,
    completed: body.completed !== undefined ? body.completed : existing.completed,
  };
}

function sendValidationError(res, result) {
  return res.status(400).json({ error: result.errors[0] });
}

function createTasksRouter(db) {
  const router = express.Router();

  router.get('/lists/:listId/tasks', (req, res) => {
    const listId = Number(req.params.listId);
    if (!listsRepository.findById(db, listId)) {
      return res.status(404).json({ error: 'Lista não encontrada.' });
    }
    res.json({ tasks: tasksRepository.findAllByListId(db, listId) });
  });

  router.post('/lists/:listId/tasks', (req, res) => {
    const listId = Number(req.params.listId);
    if (!listsRepository.findById(db, listId)) {
      return res.status(404).json({ error: 'Lista não encontrada.' });
    }
    const result = validateTask(req.body ?? {});
    if (result.errors.length > 0) return sendValidationError(res, result);
    const task = tasksRepository.create(db, { ...result.value, listId });
    res.status(201).json({ task });
  });

  router.patch('/tasks/:id', (req, res) => {
    const existing = tasksRepository.findById(db, Number(req.params.id));
    if (!existing) return res.status(404).json({ error: 'Tarefa não encontrada.' });
    const result = validateTask(mergeTaskInput(existing, req.body ?? {}));
    if (result.errors.length > 0) return sendValidationError(res, result);
    const task = tasksRepository.update(db, existing.id, result.value);
    res.json({ task });
  });

  router.delete('/tasks/:id', (req, res) => {
    const removed = tasksRepository.remove(db, Number(req.params.id));
    if (!removed) return res.status(404).json({ error: 'Tarefa não encontrada.' });
    res.status(204).end();
  });

  return router;
}

module.exports = { createTasksRouter };
