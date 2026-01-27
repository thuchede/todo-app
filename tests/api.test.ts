import { describe, it, expect, vi, beforeEach } from "vitest";
import { GET, POST } from "@/app/api/todos/route";

// Mock the database module
vi.mock("@/lib/db", () => ({
  getAllTodos: vi.fn(() => [
    { id: 1, text: "Test todo 1", status: "todo" },
    { id: 2, text: "Test todo 2", status: "completed" },
  ]),
  createTodo: vi.fn((text: string, status: string) => ({
    id: 3,
    text,
    status,
  })),
}));

describe("Todos API Routes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("GET /api/todos", () => {
    it("should return all todos", async () => {
      const response = await GET();
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(Array.isArray(data)).toBe(true);
      expect(data.length).toBe(2);
    });

    it("should return todos with correct structure", async () => {
      const response = await GET();
      const data = await response.json();

      expect(data[0]).toHaveProperty("id");
      expect(data[0]).toHaveProperty("text");
      expect(data[0]).toHaveProperty("status");
    });
  });

  describe("POST /api/todos", () => {
    it("should create a new todo", async () => {
      const request = new Request("http://localhost/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: "New test todo" }),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data.text).toBe("New test todo");
      expect(data.status).toBe("todo");
    });

    it("should create a todo with completed status", async () => {
      const request = new Request("http://localhost/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: "Completed todo", status: "completed" }),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data.status).toBe("completed");
    });

    it("should return 400 if text is missing", async () => {
      const request = new Request("http://localhost/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBeDefined();
    });

    it("should return 400 if text is not a string", async () => {
      const request = new Request("http://localhost/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: 123 }),
      });

      const response = await POST(request);

      expect(response.status).toBe(400);
    });
  });
});
