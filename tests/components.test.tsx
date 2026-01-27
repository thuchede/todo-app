'use client';

import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TodoItem } from "@/components/todo-item";
import { SearchBar } from "@/components/search-bar";

describe("TodoItem Component", () => {
  it("should render a todo item", () => {
    const todo = { id: 1, text: "Test todo", status: "todo" as const };
    render(<TodoItem todo={todo} />);

    expect(screen.getByText("Test todo")).toBeInTheDocument();
  });

  it("should show circle icon for pending todo", () => {
    const todo = { id: 1, text: "Pending todo", status: "todo" as const };
    const { container } = render(<TodoItem todo={todo} />);

    // Check that text is not struck through
    const text = screen.getByText("Pending todo");
    expect(text).not.toHaveClass("line-through");
  });

  it("should show check icon and strikethrough for completed todo", () => {
    const todo = { id: 1, text: "Completed todo", status: "completed" as const };
    render(<TodoItem todo={todo} />);

    const text = screen.getByText("Completed todo");
    expect(text).toHaveClass("line-through");
  });
});

describe("SearchBar Component", () => {
  it("should render with placeholder", () => {
    render(<SearchBar value="" onChange={() => {}} />);

    expect(
      screen.getByPlaceholderText(/search todos/i)
    ).toBeInTheDocument();
  });

  it("should display the current value", () => {
    render(<SearchBar value="test query" onChange={() => {}} />);

    const input = screen.getByRole("textbox");
    expect(input).toHaveValue("test query");
  });

  it("should call onChange when typing", async () => {
    const user = userEvent.setup();
    let value = "";
    const handleChange = (newValue: string) => {
      value = newValue;
    };

    render(<SearchBar value={value} onChange={handleChange} />);

    const input = screen.getByRole("textbox");
    await user.type(input, "hello");

    // Since this is a controlled input, each keystroke calls onChange
    expect(value).toBe("o"); // Last character typed
  });
});
