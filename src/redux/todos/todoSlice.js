const initialState = {
  data: [],
  loading: false,
  error: null,
};

//setelah membuat action di thunk, maka kita buat reducer untuk mengelola state todo berdasarkan action yg dikirimkan dari thunk
const todoReducer = (state = initialState, action) => {
 //disini switch untuk mengecek tipe action yang dikirimkan dari thunk, lalu mengubah state sesuai dengan tipe actionnya
  switch (action.type) {
    // ===== FETCH TODOS =====
    //bagian untuk fetch data todo dengan mengubah state loading menjadi true saat request dimulai
    case "FETCH_TODOS_REQUEST":
      return {
        ...state,
        loading: true, 
        error: null,
      };
   //bagian untuk mengubah state loading menjadi false dan menyimpan data todo yang berhasil di fetch ke state
    case "FETCH_TODOS_SUCCESS":
      return {
        ...state,
        loading: false,
        data: action.payload,
      };
    //disini saya menambahkan case utnuk menangani error jika terjadi kesalahan saat fetch data 
    case "FETCH_TODOS_FAILURE":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    // ===== ADD TODO =====
    case "ADD_TODO_REQUEST":
      return {
        ...state,
        loading: true,
      };

    case "ADD_TODO_SUCCESS":
      return {
        ...state,
        loading: false,
        data: [action.payload, ...state.data],
      };

    case "ADD_TODO_FAILURE":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    // ===== DELETE TODO =====
    case "DELETE_TODO_SUCCESS":
      return {
        ...state,
        data: state.data.filter(
          (todo) => todo.id !== action.payload
        ),
      };

    // ===== TOGGLE TODO =====
    case "TOGGLE_TODO_SUCCESS":
      return {
        ...state,
        data: state.data.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };

    default:
      return state;
  }
};

export default todoReducer;
