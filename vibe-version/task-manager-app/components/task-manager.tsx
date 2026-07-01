"use client"

import { useMemo, useState } from "react"
import { Check, Plus, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

type Task = {
  id: string
  title: string
  completed: boolean
}

type Filter = "all" | "active" | "completed"

const FILTERS: { label: string; value: Filter }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" },
]

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "Sketch the weekend plan", completed: false },
    { id: "2", title: "Read two chapters", completed: true },
  ])
  const [draft, setDraft] = useState("")
  const [filter, setFilter] = useState<Filter>("all")

  const addTask = () => {
    const title = draft.trim()
    if (!title) return
    setTasks((prev) => [
      { id: crypto.randomUUID(), title, completed: false },
      ...prev,
    ])
    setDraft("")
  }

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    )
  }

  const removeTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const filteredTasks = useMemo(() => {
    if (filter === "active") return tasks.filter((t) => !t.completed)
    if (filter === "completed") return tasks.filter((t) => t.completed)
    return tasks
  }, [tasks, filter])

  const activeCount = tasks.filter((t) => !t.completed).length

  return (
    <div className="w-full max-w-md">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-balance">Tasks</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {activeCount} {activeCount === 1 ? "task" : "tasks"} remaining
        </p>
      </header>

      {/* Add task */}
      <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 shadow-sm focus-within:ring-2 focus-within:ring-ring">
        <Plus className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.nativeEvent.isComposing && e.keyCode !== 229) {
              addTask()
            }
          }}
          placeholder="Add a task and press Enter"
          aria-label="Add a task"
          className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
        />
      </div>

      {/* Filter tabs */}
      <div
        role="tablist"
        aria-label="Filter tasks"
        className="mt-5 inline-flex items-center gap-1 rounded-lg bg-muted p-1"
      >
        {FILTERS.map((f) => (
          <button
            key={f.value}
            role="tab"
            aria-selected={filter === f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              filter === f.value
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Task list */}
      <ul className="mt-4 flex flex-col gap-2">
        {filteredTasks.length === 0 ? (
          <li className="rounded-xl border border-dashed border-border px-4 py-10 text-center text-sm text-muted-foreground">
            No tasks here yet.
          </li>
        ) : (
          filteredTasks.map((task) => (
            <li
              key={task.id}
              className="group flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-3 shadow-sm transition-colors"
            >
              <button
                onClick={() => toggleTask(task.id)}
                role="checkbox"
                aria-checked={task.completed}
                aria-label={task.completed ? "Mark as active" : "Mark as complete"}
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                  task.completed
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-primary",
                )}
              >
                {task.completed && <Check className="size-3" aria-hidden="true" />}
              </button>

              <span
                className={cn(
                  "flex-1 text-sm text-pretty transition-colors",
                  task.completed && "text-muted-foreground line-through",
                )}
              >
                {task.title}
              </span>

              <button
                onClick={() => removeTask(task.id)}
                aria-label="Delete task"
                className="text-muted-foreground opacity-0 transition-opacity hover:text-destructive focus-visible:opacity-100 group-hover:opacity-100"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}
