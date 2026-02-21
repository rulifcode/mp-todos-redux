const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=5";

//melakukan fetch data dari API dan mengirimkan action ke reducer berdasarkan hasilnya
export const fetchTodos = () => async (dispatch) => {
  dispatch({ type: "FETCH_TODOS_REQUEST" });
//membuat permintaan GET ke API untuk mengambil daftar ke todos
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    dispatch({ type: "FETCH_TODOS_SUCCESS", payload: data });
  } catch (err) {
    dispatch({ type: "FETCH_TODOS_FAILURE", payload: err.message });
  }
};

//menambahkan todo baru dengan mengirimkan permintaan post ke api dan mengirimkan actionnya ke reducer
export const addTodo = (title) => async (dispatch) => {
  dispatch({ type: "ADD_TODO_REQUEST" });

  //pengkondisian bahwa judul title tidak boleh kosong
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({//stringify digunakan untuk mengubah data menjadi format json
        title,
        completed: false, //jika false maka todo belum selesai dan jika true maka todo sudah selesai 
        userId: 1, 
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();
    dispatch({ type: "ADD_TODO_SUCCESS", payload: data });
  } catch (err) {
    dispatch({ type: "ADD_TODO_FAILURE", payload: err.message });
  }
};

//bagian untuk menghapus todo dengan mengirimkan permintaan delete ke api sekaligus -> action ke reducer untuk menghapus todo 
export const deleteTodo = (id) => async (dispatch) => {
  dispatch({ type: "DELETE_TODO_REQUEST" });
//melakukan try cath untuk menangani error jika terjadi kesalahan saat delete 
  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    dispatch({ type: "DELETE_TODO_SUCCESS", payload: id });
  } catch (err) {
    dispatch({ type: "DELETE_TODO_FAILURE", payload: err.message });
  }
};

//bagian untuk toggle todo yang sudah selesai atau belum dengan mengirimkan permintaan patch ke api 
export const toggleTodo = (id) => async (dispatch) => {
  dispatch({ type: "TOGGLE_TODO_REQUEST" });

  try {
    await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ completed: true }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    dispatch({ type: "TOGGLE_TODO_SUCCESS", payload: id });
  } catch (err) {
    dispatch({ type: "TOGGLE_TODO_FAILURE", payload: err.message });
  }
};
