import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodos } from "../redux/todos/todoThunk";
import TodoInput from "../components/todos/TodoInput";
import TodoList from "../components/todos/TodoList";

//bagian untuk menampung semua komponen yang ada di halaman dashboard, seperti input untuk menambahkan semua todo
const Dashboard = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.todos);

  //useffect untuk melakukan fetch data todo saat halaman dashboard pertama kali di render
  useEffect(() => {
    dispatch(fetchTodos()); 
  }, [dispatch]);

  if (loading) return <p className="text-center" role="status" aria-live="polite">Loading...</p>;
  if (error) return <p className="text-center text-red-500" role="alert">{error}</p>;

  const activeTodos = data.filter((t) => !t.completed);
  const completedTodos = data.filter((t) => t.completed);

  return (
    <main className="max-w-[640px] mx-auto px-4 sm:px-0">

      {/* Input Section */}
      <section aria-label="Tambah Todo" className="-mt-15 mb-10 flex justify-center">
        <TodoInput />
      </section>

      {/* Filter Info */}
      <div
        className="flex flex-wrap justify-between items-center gap-y-2 text-sm mb-3"
        aria-label="Ringkasan todo"
      >
        <span className="text-[#4EA8DE] font-medium flex items-center gap-2">
          Belum Selesai
          <span
            className="bg-[#4EA8DE]/20 text-[#4EA8DE] px-2 py-[2px] rounded-full text-xs"
            aria-label={`${activeTodos.length} todo belum selesai`}
          >
            {activeTodos.length}
          </span>
        </span>

        <span className="text-[#5E60CE] font-medium flex items-center gap-2">
          Selesai
          <span
            className="bg-[#5E60CE]/20 text-[#5E60CE] px-2 py-[2px] rounded-full text-xs"
            aria-label={`${completedTodos.length} dari ${data.length} todo selesai`}
          >
            {completedTodos.length} de {data.length}
          </span>
        </span>
      </div>

      {/* Todo Lists */}
      <div className="space-y-2">
        {data.length === 0 ? (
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
            <p className="text-gray-500 text-sm sm:text-base font-medium">
              Belum ada tugas untuk saat ini
            </p>
            <p className="text-gray-400 text-xs sm:text-sm mt-1">
              Silahkan tambah tugas baru pada form di atas
            </p>
          </div>
        ) : (
          <>
            <section aria-label="Todo belum selesai">
              <TodoList todos={activeTodos} />
            </section>
            <section aria-label="Todo selesai">
              <TodoList todos={completedTodos} />
            </section>
          </>
        )}
      </div>

    </main>
  );
};

export default Dashboard;