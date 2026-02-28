const initialState = {
  data: [],
  loading: false,
  error: null,
};

const todoReducer = (state = initialState, action) => {
  switch (action.type) {

    // ===== FETCH TODOS =====
    case "FETCH_TODOS_REQUEST":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "FETCH_TODOS_SUCCESS":
      return {
        ...state,
        loading: false,
        data: action.payload,
      };

    case "FETCH_TODOS_FAILURE":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    // ===== ADD TODO =====
    case "ADD_TODO_SUCCESS":
      return {
        ...state,
        data: [action.payload, ...state.data],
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