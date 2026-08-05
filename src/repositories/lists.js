'use strict';

function mapList(row) {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    archived: Boolean(row.archived),
    createdAt: row.created_at,
    openTasksCount: row.open_tasks_count,
  };
}

function escapeLike(term) {
  return term.replace(/[\\%_]/g, (char) => `\\${char}`);
}

const LIST_COLUMNS = `
  SELECT l.id, l.title, l.category, l.archived, l.created_at,
         (SELECT COUNT(*) FROM tasks t WHERE t.list_id = l.id AND t.completed = 0) AS open_tasks_count
  FROM lists l
`;

function findAll(db, term) {
  const params = {};
  let where = '';
  if (term) {
    where = "WHERE l.title LIKE @term ESCAPE '\\' OR l.category LIKE @term ESCAPE '\\'";
    params.term = `%${escapeLike(term)}%`;
  }
  const rows = db.prepare(`${LIST_COLUMNS} ${where} ORDER BY l.title COLLATE NOCASE`).all(params);
  return rows.map(mapList);
}

function findById(db, id) {
  const row = db.prepare(`${LIST_COLUMNS} WHERE l.id = ?`).get(id);
  return row ? mapList(row) : undefined;
}

function create(db, { title, category }) {
  const result = db.prepare('INSERT INTO lists (title, category) VALUES (?, ?)').run(title, category);
  return findById(db, Number(result.lastInsertRowid));
}

function update(db, id, { title, category, archived }) {
  db.prepare('UPDATE lists SET title = ?, category = ?, archived = ? WHERE id = ?').run(
    title,
    category,
    archived ? 1 : 0,
    id,
  );
  return findById(db, id);
}

function remove(db, id) {
  const result = db.prepare('DELETE FROM lists WHERE id = ?').run(id);
  return result.changes > 0;
}

module.exports = { findAll, findById, create, update, remove };
