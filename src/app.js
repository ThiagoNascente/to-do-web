'use strict';

const path = require('node:path');
const express = require('express');
const { createListsRouter } = require('./routes/lists');
const { createTasksRouter } = require('./routes/tasks');

function createApp(db, options = {}) {
  const app = express();
  app.use(express.json());
  app.use('/api/lists', createListsRouter(db));
  app.use('/api', createTasksRouter(db));

  if (options.serveStatic !== false) {
    app.use(express.static(path.join(__dirname, '..', 'public')));
  }

  app.use('/api', (req, res) => {
    res.status(404).json({ error: 'Recurso não encontrado.' });
  });

  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    if (error.type === 'entity.parse.failed') {
      return res.status(400).json({ error: 'Dados enviados em formato inválido.' });
    }
    console.error(error);
    res.status(500).json({ error: 'Não foi possível concluir a operação. Tente novamente.' });
  });

  return app;
}

module.exports = { createApp };
