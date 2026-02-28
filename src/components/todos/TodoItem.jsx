import { useState, useCallback, lazy, Suspense } from "react";
import { useDispatch } from "react-redux";
import { toggleTodo, deleteTodo } from "../../redux/todos/todoThunk";
import { toast } from "react-toastify";
import React from "react";

// mencoba menambahkan lazy load dengan confirm modal untuk konfirmasi sebelum menghapus 
const ConfirmModal = lazy(() => import("../ui/ConfirmModal")); 

const TodoItem = React.memo(({ todo }) => {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);

  // stabil function reference
  const handleToggle = useCallback(() => {
    dispatch(toggleTodo(todo.id, todo.completed));
    toast.success(
      todo.completed ? "Todo dikembalikan ke aktif!" : "Todo selesai 🎉"
    );
  }, [dispatch, todo.id, todo.completed]);

  const handleDeleteConfirm = useCallback(() => {
    dispatch(deleteTodo(todo.id));
    toast.info("Todo berhasil dihapus!");
    setIsOpen(false);
  }, [dispatch, todo.id]);

  const openModal = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  console.log("Render: - TodoItem.jsx:36", todo.id);

  return (
    <>
      <div
        className={`flex items-center justify-between p-3 border rounded ${
          todo.completed ? "bg-gray-200 text-gray-400" : "bg-white"
        }`}
      >
        <div
          onClick={handleToggle}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div
            className={`
              w-6 h-6 rounded-full
              flex items-center justify-center
              transition-all duration-200
              ${
                todo.completed
                  ? "bg-[#5E60CE] opacity-90"
                  : "border-2 border-[#4EA8DE] bg-transparent"
              }
              ${
                !todo.completed &&
                "group-hover:border-[#1E6F9F] group-hover:bg-[#1E6F9F]/10"
              }
            `}
          >
            {todo.completed && (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M20 6L9 17L4 12"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>

          <span className={todo.completed ? "line-through" : ""}>
            {todo.title}
          </span>
        </div>

        <button
          onClick={openModal}
          className="
            w-6 h-6
            flex items-center justify-center
            rounded-[4px]
            text-gray-400
            transition-all duration-200
            hover:bg-gray-400
            hover:text-[#E25858]
          "
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14H6L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4h6v2" />
          </svg>
        </button>
      </div>

      <Suspense fallback={null}>
        {isOpen && (
          <ConfirmModal
            isOpen={isOpen}
            onClose={closeModal}
            onConfirm={handleDeleteConfirm}
            message="Yakin ingin menghapus todo ini?"
          />
        )}
      </Suspense>
    </>
  );
});

export default TodoItem;