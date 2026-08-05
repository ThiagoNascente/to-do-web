'use strict';

require('dotenv').config();
const path = require('node:path');
const { createApp } = require('./src/app');
const { openDatabase } = require('./src/db');

const port = Number(process.env.PORT) || 3000;
const dbPath = process.env.DB_PATH ? path.resolve(process.env.DB_PATH) : path.join(__dirname, 'data', 'todo.db');

const db = openDatabase(dbPath);
const app = createApp(db);

app.listen(port, () => {
  console.log(`To-Do rodando em http://localhost:${port}`);
});
