const initialState = {
  data: [],
  loading: false,
  error: null,
};

//bagian untuk membuat reducer untuk mengelola state todo berdasarkan action yang dikirimkan dari thunk
const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    // ===== FETCH =====
    case "FETCH_TODOS_REQUEST":
      return { ...state, loading: true };

    case "FETCH_TODOS_SUCCESS":
      return { ...state, loading: false, data: action.payload };

    case "FETCH_TODOS_FAILURE":
      return { ...state, loading: false, error: action.payload };

    // ===== ADD =====
    case "ADD_TODO_REQUEST":
      return { ...state, loading: true };

    case "ADD_TODO_SUCCESS":
      return {
        ...state,
        loading: false,
        data: [action.payload, ...state.data],
      };

    case "ADD_TODO_FAILURE":
      return { ...state, loading: false, error: action.payload };

    // ===== DELETE =====
    case "DELETE_TODO_SUCCESS":
      return {
        ...state,
        loading: false,
       data: (state.data || []).filter((todo) => todo.id !== action.payload),
      };

    // ===== TOGGLE =====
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
