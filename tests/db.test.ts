import { describe, it, expect } from "vitest";
import {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
} from "@/lib/db";

describe("Database Operations", () => {
  describe("getAllTodos", () => {
    it("should return an array of todos", () => {
      const todos = getAllTodos();
      expect(Array.isArray(todos)).toBe(true);
      expect(todos.length).toBeGreaterThan(0);
    });

    it("should return todos with correct structure", () => {
      const todos = getAllTodos();
      const todo = todos[0];
      expect(todo).toHaveProperty("id");
      expect(todo).toHaveProperty("text");
      expect(todo).toHaveProperty("status");
      expect(typeof todo.id).toBe("number");
      expect(typeof todo.text).toBe("string");
      expect(["todo", "completed"]).toContain(todo.status);
    });

    it("should return 50 seeded todos", () => {
      const todos = getAllTodos();
      expect(todos.length).toBeGreaterThanOrEqual(50);
    });
  });

  describe("getTodoById", () => {
    it("should return a todo by id", () => {
      const todo = getTodoById(1);
      expect(todo).toBeDefined();
      expect(todo?.id).toBe(1);
    });

    it("should return undefined for non-existent id", () => {
      const todo = getTodoById(99999);
      expect(todo).toBeUndefined();
    });
  });

  describe("createTodo", () => {
    it("should create a new todo with default status", () => {
      const text = "Test todo item";
      const todo = createTodo(text);
      expect(todo.text).toBe(text);
      expect(todo.status).toBe("todo");
      expect(todo.id).toBeDefined();
    });

    it("should create a todo with completed status", () => {
      const text = "Completed test item";
      const todo = createTodo(text, "completed");
      expect(todo.text).toBe(text);
      expect(todo.status).toBe("completed");
    });
  });

  describe("updateTodo", () => {
    it("should update todo text", () => {
      const original = createTodo("Original text");
      const updated = updateTodo(original.id, { text: "Updated text" });
      expect(updated?.text).toBe("Updated text");
      expect(updated?.status).toBe(original.status);
    });

    it("should update todo status", () => {
      const original = createTodo("Status test");
      const updated = updateTodo(original.id, { status: "completed" });
      expect(updated?.status).toBe("completed");
      expect(updated?.text).toBe(original.text);
    });

    it("should return undefined for non-existent id", () => {
      const updated = updateTodo(99999, { text: "New text" });
      expect(updated).toBeUndefined();
    });
  });

  describe("deleteTodo", () => {
    it("should delete an existing todo", () => {
      const todo = createTodo("To be deleted");
      const result = deleteTodo(todo.id);
      expect(result).toBe(true);
      expect(getTodoById(todo.id)).toBeUndefined();
    });

    it("should return false for non-existent id", () => {
      const result = deleteTodo(99999);
      expect(result).toBe(false);
    });
  });
});
