'use strict';

function mapTask(row) {
  return {
    id: row.id,
    listId: row.list_id,
    title: row.title,
    description: row.description,
    priority: row.priority,
    deadline: row.deadline,
    completed: Boolean(row.completed),
    createdAt: row.created_at,
  };
}

function findAllByListId(db, listId) {
  const rows = db.prepare('SELECT * FROM tasks WHERE list_id = ? ORDER BY created_at, id').all(listId);
  return rows.map(mapTask);
}

function findById(db, id) {
  const row = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
  return row ? mapTask(row) : undefined;
}

function create(db, { listId, title, description, priority, deadline }) {
  const result = db
    .prepare(
      `INSERT INTO tasks (list_id, title, description, priority, deadline)
       VALUES (?, ?, ?, ?, ?)`,
    )
    .run(listId, title, description, priority, deadline);
  return findById(db, Number(result.lastInsertRowid));
}

function update(db, id, { title, description, priority, deadline, completed }) {
  db.prepare(
    `UPDATE tasks
     SET title = ?, description = ?, priority = ?, deadline = ?, completed = ?
     WHERE id = ?`,
  ).run(title, description, priority, deadline, completed ? 1 : 0, id);
  return findById(db, id);
}

function remove(db, id) {
  const result = db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
  return result.changes > 0;
}

module.exports = { findAllByListId, findById, create, update, remove };
