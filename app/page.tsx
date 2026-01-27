"use client";

import { useState } from "react";
import { SearchBar } from "@/components/search-bar";
import { TodoList } from "@/components/todo-list";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Todo List</h1>
          <p className="text-muted-foreground">
            Manage your tasks and stay organized
          </p>
        </header>

        <div className="mb-6">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        <TodoList searchQuery={searchQuery} />
      </div>
    </main>
  );
}
