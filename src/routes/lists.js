'use strict';

const express = require('express');
const { validateList } = require('../validation');
const listsRepository = require('../repositories/lists');

function isUniqueViolation(error) {
  return error?.errcode === 2067 || String(error?.code).includes('UNIQUE');
}

function mergeListInput(existing, body) {
  return {
    title: typeof body.title === 'string' ? body.title : existing.title,
    category: typeof body.category === 'string' ? body.category : existing.category,
    archived: typeof body.archived === 'boolean' ? body.archived : existing.archived,
  };
}

function sendValidationError(res, result) {
  return res.status(400).json({ error: result.errors[0] });
}

function createListsRouter(db) {
  const router = express.Router();

  router.get('/', (req, res) => {
    const term = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    res.json({ lists: listsRepository.findAll(db, term) });
  });

  router.get('/:id', (req, res) => {
    const list = listsRepository.findById(db, Number(req.params.id));
    if (!list) return res.status(404).json({ error: 'Lista não encontrada.' });
    res.json({ list });
  });

  router.post('/', (req, res) => {
    const result = validateList(req.body ?? {});
    if (result.errors.length > 0) return sendValidationError(res, result);
    try {
      const list = listsRepository.create(db, result.value);
      res.status(201).json({ list });
    } catch (error) {
      if (isUniqueViolation(error)) {
        return res.status(409).json({ error: 'Já existe uma lista com esse título.' });
      }
      throw error;
    }
  });

  router.patch('/:id', (req, res) => {
    const existing = listsRepository.findById(db, Number(req.params.id));
    if (!existing) return res.status(404).json({ error: 'Lista não encontrada.' });
    const result = validateList(mergeListInput(existing, req.body ?? {}));
    if (result.errors.length > 0) return sendValidationError(res, result);
    try {
      const list = listsRepository.update(db, existing.id, result.value);
      res.json({ list });
    } catch (error) {
      if (isUniqueViolation(error)) {
        return res.status(409).json({ error: 'Já existe uma lista com esse título.' });
      }
      throw error;
    }
  });

  router.delete('/:id', (req, res) => {
    const removed = listsRepository.remove(db, Number(req.params.id));
    if (!removed) return res.status(404).json({ error: 'Lista não encontrada.' });
    res.status(204).end();
  });

  return router;
}

module.exports = { createListsRouter };
