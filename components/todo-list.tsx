"use client";

import useSWR from "swr";
import { TodoItem } from "./todo-item";
import { Skeleton } from "@/components/ui/skeleton";
import type { Todo } from "@/lib/types";
import {useEffect, useState} from "react";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

interface TodoListProps {
  searchQuery: string;
}

export function TodoList({ searchQuery }: TodoListProps) {
  const { data: todos, error, isLoading } = useSWR<Todo[]>("/api/todos", fetcher);

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 10 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive">Failed to load todos. Please try again later.</p>
      </div>
    );
  }

  if (!todos || todos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No todos found.</p>
      </div>
    );
  }

  // Search filtering (not implemented yet - just showing all todos)
  const filteredTodos = searchQuery
    ? todos.filter((todo) =>
        todo.text.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : todos;

  const completedCount = todos.filter((t) => t.status === "completed").length;
  const todoCount = todos.filter((t) => t.status === "todo").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Showing {filteredTodos.length} of {todos.length} todos
        </span>
        <span>
          {todoCount} pending, {completedCount} completed
        </span>
      </div>
      <div className="space-y-2">
        {filteredTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </div>
    </div>
  );
}
