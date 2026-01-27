import Database from "better-sqlite3";
import seedTodos from "./data/seed-todos.json";

export interface Todo {
  id: number;
  text: string;
  status: "todo" | "completed";
}

// Create in-memory SQLite database
const db = new Database(":memory:");

// Initialize the database schema
db.exec(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL,
    status TEXT CHECK(status IN ('todo', 'completed')) NOT NULL DEFAULT 'todo'
  )
`);

// Check if database is already seeded
const count = db.prepare("SELECT COUNT(*) as count FROM todos").get() as {
  count: number;
};

if (count.count === 0) {
  // Seed the database with initial todos
  const insert = db.prepare("INSERT INTO todos (text, status) VALUES (?, ?)");
  const insertMany = db.transaction((todos: typeof seedTodos) => {
    for (const todo of todos) {
      insert.run(todo.text, todo.status);
    }
  });
  insertMany(seedTodos);
}

// Database query functions
export function getAllTodos(): Todo[] {
  return db.prepare("SELECT * FROM todos ORDER BY id ASC").all() as Todo[];
}

export function getTodoById(id: number): Todo | undefined {
  return db.prepare("SELECT * FROM todos WHERE id = ?").get(id) as
    | Todo
    | undefined;
}

export function createTodo(
  text: string,
  status: "todo" | "completed" = "todo"
): Todo {
  const result = db
    .prepare("INSERT INTO todos (text, status) VALUES (?, ?)")
    .run(text, status);
  return getTodoById(Number(result.lastInsertRowid))!;
}

export function updateTodo(
  id: number,
  updates: Partial<Pick<Todo, "text" | "status">>
): Todo | undefined {
  const todo = getTodoById(id);
  if (!todo) return undefined;

  const newText = updates.text ?? todo.text;
  const newStatus = updates.status ?? todo.status;

  db.prepare("UPDATE todos SET text = ?, status = ? WHERE id = ?").run(
    newText,
    newStatus,
    id
  );
  return getTodoById(id);
}

export function deleteTodo(id: number): boolean {
  const result = db.prepare("DELETE FROM todos WHERE id = ?").run(id);
  return result.changes > 0;
}

export default db;
