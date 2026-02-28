import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../../redux/todos/todoThunk";
import { toast } from "react-toastify";

//bagian untuk tampilan form input untuk menambahkan todo baru
const TodoInput = () => {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  //disini saya update toask di handle submit untuk memberikan validasi jika title kosong dan memberikan notifikasi jika
  //todo berhasil ditambahkan atau gagal menambahkan todo
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!title.trim()) {
    toast.warning("Judul tidak boleh kosong!");
    return;
  }

  try {
    await dispatch(addTodo(title));
    toast.success("Todo berhasil ditambahkan!");
    setTitle("");
  } catch (error) {
    toast.error(error.message);
  }
};

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full max-w-[600px] mx-auto px-4 sm:px-0"
    >
      <input
        type="text"
        placeholder="Tambahkan tugas baru"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 w-full h-[54px] px-4 py-4 rounded-lg border border-[#0D0D0D] focus:border-[#4EA8DE] focus:outline-none focus:ring-0 transition-colors duration-200 placeholder:text-gray-400 text-sm bg-white"
      />

      <button
        type="submit"
        className="flex items-center justify-center gap-2 h-[54px] px-6 bg-[#1E6F9F] hover:bg-[#4EA8DE] active:scale-95 text-white text-sm font-semibold rounded-lg transition-all duration-200 whitespace-nowrap w-full sm:w-auto"
      >
        {/* Untuk icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Tambah
      </button>
    </form>
  );
};

export default TodoInput;