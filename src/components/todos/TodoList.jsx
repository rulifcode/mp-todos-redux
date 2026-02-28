import React, { useMemo } from "react";
import TodoItem from "./TodoItem";

const TodoList = React.memo(({ todos }) => {
  // Memoize mapping supaya tidak dibuat ulang kalau todos sama
  const renderedTodos = useMemo(() => {
    return todos.map((todo) => (
      <TodoItem key={todo.id} todo={todo} />
    ));
  }, [todos]);

  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-16 h-16 text-gray-300 mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
        <p className="text-gray-400 text-sm sm:text-base font-medium">
          Tidak ada todo
        </p>
        <p className="text-gray-300 text-xs sm:text-sm mt-1">
          Tambahkan tugas baru di atas
        </p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3 w-full px-4 sm:px-0">
      {renderedTodos}
    </ul>
  );
});

export default TodoList;