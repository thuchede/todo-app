import { CheckCircle2, Circle } from "lucide-react";
import type { Todo } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const isCompleted = todo.status === "completed";

  return (
    <div
      className={cn(
        "flex items-center gap-3 p-4 rounded-lg border bg-card transition-colors",
        isCompleted && "bg-muted/50"
      )}
    >
      {isCompleted ? (
        <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" />
      ) : (
        <Circle className="h-5 w-5 text-muted-foreground shrink-0" />
      )}
      <span
        className={cn(
          "text-sm",
          isCompleted && "text-muted-foreground line-through"
        )}
      >
        {todo.text}
      </span>
    </div>
  );
}
