import todoReducer from "./todoSlice";

describe("todoReducer", () => {
  const initialState = {
    data: [],
    loading: false,
    error: null,
  };

  // ===============================
  // FETCH TODOS
  // ===============================

  it("should handle FETCH_TODOS_REQUEST", () => {
    const action = { type: "FETCH_TODOS_REQUEST" };
    const state = todoReducer(initialState, action);

    expect(state.loading).toBe(true);
    expect(state.error).toBe(null);
  });

  it("should handle FETCH_TODOS_SUCCESS", () => {
    const mockData = [
      { id: 1, title: "Test Todo", completed: false },
    ];

    const action = {
      type: "FETCH_TODOS_SUCCESS",
      payload: mockData,
    };

    const state = todoReducer(initialState, action);

    expect(state.loading).toBe(false);
    expect(state.data).toEqual(mockData);
  });

  it("should handle FETCH_TODOS_FAILURE", () => {
    const action = {
      type: "FETCH_TODOS_FAILURE",
      payload: "Error",
    };

    const state = todoReducer(initialState, action);

    expect(state.loading).toBe(false);
    expect(state.error).toBe("Error");
  });

  // ===============================
  // ADD TODO
  // ===============================

  it("should handle ADD_TODO_SUCCESS", () => {
    const newTodo = {
      id: 2,
      title: "New Todo",
      completed: false,
    };

    const action = {
      type: "ADD_TODO_SUCCESS",
      payload: newTodo,
    };

    const state = todoReducer(initialState, action);

    expect(state.data[0]).toEqual(newTodo);
  });

  // ===============================
  // DELETE TODO
  // ===============================

  it("should handle DELETE_TODO_SUCCESS", () => {
    const currentState = {
      ...initialState,
      data: [
        { id: 1, title: "Todo 1", completed: false },
        { id: 2, title: "Todo 2", completed: false },
      ],
    };

    const action = {
      type: "DELETE_TODO_SUCCESS",
      payload: 1,
    };

    const state = todoReducer(currentState, action);

    expect(state.data.length).toBe(1);
    expect(state.data[0].id).toBe(2);
  });

  // ===============================
  // TOGGLE TODO
  // ===============================

  it("should handle TOGGLE_TODO_SUCCESS", () => {
    const currentState = {
      ...initialState,
      data: [
        { id: 1, title: "Todo 1", completed: false },
      ],
    };

    const action = {
      type: "TOGGLE_TODO_SUCCESS",
      payload: 1,
    };

    const state = todoReducer(currentState, action);

    expect(state.data[0].completed).toBe(true);
  });
});