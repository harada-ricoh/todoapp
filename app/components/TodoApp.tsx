"use client";

import { useState, useRef, useEffect } from "react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

type Filter = "all" | "active" | "completed";

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) {
      setTodos(
        JSON.parse(saved).map((t: Todo) => ({
          ...t,
          createdAt: new Date(t.createdAt),
        }))
      );
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos([
      ...todos,
      { id: Date.now(), text: trimmed, completed: false, createdAt: new Date() },
    ]);
    setInput("");
    inputRef.current?.focus();
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.completed));
  };

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  const filterLabels: { key: Filter; label: string }[] = [
    { key: "all", label: "すべて" },
    { key: "active", label: "未完了" },
    { key: "completed", label: "完了済み" },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-start pt-16 px-4">
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-stone-800">
          ✓ ToDo
        </h1>
        <p className="mt-2 text-sm text-stone-400">今日のタスクを整理しよう</p>
      </div>

      {/* Input area */}
      <div className="w-full max-w-lg">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="新しいタスクを入力..."
            className="flex-1 rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-700 placeholder-stone-300 shadow-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
          />
          <button
            onClick={addTodo}
            className="rounded-xl bg-amber-400 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-500 active:scale-95"
          >
            追加
          </button>
        </div>

        {/* Stats & Filter */}
        {todos.length > 0 && (
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-stone-400">
              残り <span className="font-semibold text-stone-600">{activeCount}</span> 件
            </span>
            <div className="flex gap-1 rounded-lg bg-stone-100 p-1">
              {filterLabels.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                    filter === key
                      ? "bg-white text-stone-700 shadow-sm"
                      : "text-stone-400 hover:text-stone-600"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Todo list */}
        <ul className="mt-3 space-y-2">
          {filtered.length === 0 && todos.length > 0 && (
            <li className="rounded-xl bg-white py-8 text-center text-sm text-stone-300 shadow-sm">
              該当するタスクはありません
            </li>
          )}
          {filtered.length === 0 && todos.length === 0 && (
            <li className="rounded-xl bg-white py-12 text-center shadow-sm">
              <p className="text-2xl">📋</p>
              <p className="mt-2 text-sm text-stone-300">タスクを追加してみましょう</p>
            </li>
          )}
          {filtered.map((todo) => (
            <li
              key={todo.id}
              className={`flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm transition-all ${
                todo.completed ? "opacity-50" : ""
              }`}
            >
              {/* Checkbox */}
              <button
                onClick={() => toggleTodo(todo.id)}
                className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition ${
                  todo.completed
                    ? "border-amber-400 bg-amber-400"
                    : "border-stone-300 hover:border-amber-300"
                }`}
                aria-label={todo.completed ? "未完了に戻す" : "完了にする"}
              >
                {todo.completed && (
                  <svg className="h-3 w-3 text-white" viewBox="0 0 12 10" fill="none">
                    <path
                      d="M1 5l3.5 3.5L11 1"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>

              {/* Text */}
              <span
                className={`flex-1 text-sm ${
                  todo.completed ? "line-through text-stone-400" : "text-stone-700"
                }`}
              >
                {todo.text}
              </span>

              {/* Delete */}
              <button
                onClick={() => deleteTodo(todo.id)}
                className="flex-shrink-0 rounded-md p-1 text-stone-300 transition hover:bg-red-50 hover:text-red-400"
                aria-label="削除"
              >
                <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3 4h10M6 4V2.5A.5.5 0 016.5 2h3a.5.5 0 01.5.5V4M5 4l.5 8h5L11 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </li>
          ))}
        </ul>

        {/* Clear completed */}
        {completedCount > 0 && (
          <div className="mt-4 text-right">
            <button
              onClick={clearCompleted}
              className="text-xs text-stone-400 underline-offset-2 hover:text-red-400 hover:underline transition"
            >
              完了済み {completedCount} 件を削除
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
