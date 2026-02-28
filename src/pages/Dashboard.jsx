import { useEffect, useState, useMemo, useCallback, lazy, Suspense } from "react";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import { fetchTodos, deleteTodo } from "../redux/todos/todoThunk";
import TodoInput from "../components/todos/TodoInput";
import TodoList from "../components/todos/TodoList";

// Lazy load modal
const ConfirmModal = lazy(() => import("../components/ui/ConfirmModal"));

const Dashboard = () => {
  const dispatch = useDispatch();

  // shallowEqual untuk cegah re-render tidak perlu
  const { data, loading, error } = useSelector(
    (state) => state.todos,
    shallowEqual
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  // untuk membuka modal konfirmasi hapus
  const handleOpenDelete = useCallback((id) => {
    setSelectedId(id);
    setIsModalOpen(true);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (!selectedId) return;
    await dispatch(deleteTodo(selectedId));
    setIsModalOpen(false);
  }, [dispatch, selectedId]);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  // Memoized filtering
  const activeTodos = useMemo(() => {
    return data.filter((t) => !t.completed);
  }, [data]);

  const completedTodos = useMemo(() => {
    return data.filter((t) => t.completed);
  }, [data]);

  if (loading)
    return (
      <p className="text-center" role="status" aria-live="polite">
        Loading...
      </p>
    );

  if (error)
    return (
      <p className="text-center text-red-500" role="alert">
        {error}
      </p>
    );

  return (
    <main className="max-w-[640px] mx-auto px-4 sm:px-0">
      <section className="-mt-15 mb-10 flex justify-center">
        <TodoInput />
      </section>

      <div className="flex justify-between items-center text-sm mb-3">
        <span className="text-[#4EA8DE] font-medium">
          Belum Selesai ({activeTodos.length})
        </span>
        <span className="text-[#5E60CE] font-medium">
          Selesai ({completedTodos.length} dari {data.length})
        </span>
      </div>

      <div className="space-y-2">
        {data.length === 0 ? (
          <p className="text-center text-gray-400 py-10">
            Belum ada todo
          </p>
        ) : (
          <>
            <TodoList todos={activeTodos} />
            <TodoList todos={completedTodos} />
          </>
        )}
      </div>

      <Suspense fallback={null}>
        {isModalOpen && (
          <ConfirmModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            onConfirm={handleConfirmDelete}
            message="Yakin ingin menghapus todo ini?"
          />
        )}
      </Suspense>
    </main>
  );
};

export default Dashboard;