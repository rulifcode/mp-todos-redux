const API_URL = "https://jsonplaceholder.typicode.com/todos";

//bagian untuk mengambil data todos dar server dengan menggunakan thunk untuk menangani action asingkron
export const fetchTodos = () => async (dispatch) => {
  dispatch({ type: "FETCH_TODOS_REQUEST" });

  //penggunaan try catch untuk menangani error jika terjadi kegagalan pada saat proses pengambilan data dari server
  try {
    const res = await fetch(`${API_URL}?_limit=10`);

    if (!res.ok) {
      throw new Error("Gagal mengambil data todos");
    }

    const data = await res.json();

    dispatch({ type: "FETCH_TODOS_SUCCESS", payload: data });

    return data;
  } catch (err) {
    dispatch({ type: "FETCH_TODOS_FAILURE", payload: err.message });
    throw err;
  }
};

//add todo 
export const addTodo = (title) => async (dispatch) => {
  const tempId = Date.now(); // id sementara

  // langsung tambah ke UI dulu
  dispatch({
    type: "ADD_TODO_SUCCESS",
    payload: {
      id: tempId,
      title,
      completed: false,
      userId: 1,
    },
  });
//lalu simpan ke server
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        title,
        completed: false,
        userId: 1,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      throw new Error("Gagal menambahkan todo");
    }

    return await res.json();
  } catch (err) {
    // rollback kalau gagal
    dispatch({
      type: "DELETE_TODO_SUCCESS",
      payload: tempId,
    });

    throw err;
  }
};

//delete todo
export const deleteTodo = (id) => async (dispatch) => {
  // langsung hapus dari UI dulu
  dispatch({ type: "DELETE_TODO_SUCCESS", payload: id });

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      throw new Error("Gagal menghapus todo");
    }

    return id;
  } catch (err) {
    throw err;
  }
};

//toggle status todo
export const toggleTodo = (id, completed) => async (dispatch) => {
  // langsung update UI dulu
  dispatch({ type: "TOGGLE_TODO_SUCCESS", payload: id });

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ completed: !completed }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      throw new Error("Gagal mengubah status todo");
    }

    return id;
  } catch (err) {
    // rollback kalau gagal
    dispatch({ type: "TOGGLE_TODO_SUCCESS", payload: id });
    throw err;
  }
};