import {
  fetchTodos,
  addTodo,
  deleteTodo,
  toggleTodo,
} from "./todoThunk";

describe("todoThunk", () => {
  let dispatch;

  beforeEach(() => {
    dispatch = jest.fn();
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // =========================
  // FETCH TODOS
  // =========================
  describe("fetchTodos", () => {
    it("dispatch success when API call succeeds", async () => {
      const mockData = [{ id: 1, title: "Test Todo" }];

      fetch.mockResolvedValue({
        ok: true,
        json: async () => mockData,
      });

      const result = await fetchTodos()(dispatch);

      expect(dispatch).toHaveBeenCalledWith({
        type: "FETCH_TODOS_REQUEST",
      });

      expect(dispatch).toHaveBeenCalledWith({
        type: "FETCH_TODOS_SUCCESS",
        payload: mockData,
      });

      expect(result).toEqual(mockData);
    });

    it("dispatch failure when API fails", async () => {
      fetch.mockResolvedValue({
        ok: false,
      });

      await expect(fetchTodos()(dispatch)).rejects.toThrow(
        "Gagal mengambil data todos"
      );

      expect(dispatch).toHaveBeenCalledWith({
        type: "FETCH_TODOS_FAILURE",
        payload: "Gagal mengambil data todos",
      });
    });
  });

  // =========================
  // ADD TODO
  // =========================
  describe("addTodo", () => {
    it("adds todo successfully", async () => {
      fetch.mockResolvedValue({
        ok: true,
        json: async () => ({ id: 101 }),
      });

      await addTodo("New Todo")(dispatch);

      expect(dispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "ADD_TODO_SUCCESS",
        })
      );
    });

    it("rollbacks when API fails", async () => {
      fetch.mockResolvedValue({
        ok: false,
      });

      await expect(addTodo("Fail Todo")(dispatch)).rejects.toThrow(
        "Gagal menambahkan todo"
      );

      expect(dispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "DELETE_TODO_SUCCESS",
        })
      );
    });
  });

  // =========================
  // DELETE TODO
  // =========================
  describe("deleteTodo", () => {
    it("deletes todo successfully", async () => {
      fetch.mockResolvedValue({ ok: true });

      const result = await deleteTodo(1)(dispatch);

      expect(dispatch).toHaveBeenCalledWith({
        type: "DELETE_TODO_SUCCESS",
        payload: 1,
      });

      expect(result).toBe(1);
    });

    it("throws error when delete fails", async () => {
      fetch.mockResolvedValue({ ok: false });

      await expect(deleteTodo(1)(dispatch)).rejects.toThrow(
        "Gagal menghapus todo"
      );
    });
  });

  // =========================
  // TOGGLE TODO
  // =========================
  describe("toggleTodo", () => {
    it("toggles todo successfully", async () => {
      fetch.mockResolvedValue({ ok: true });

      const result = await toggleTodo(1, false)(dispatch);

      expect(dispatch).toHaveBeenCalledWith({
        type: "TOGGLE_TODO_SUCCESS",
        payload: 1,
      });

      expect(result).toBe(1);
    });

    it("rollbacks toggle when API fails", async () => {
      fetch.mockResolvedValue({ ok: false });

      await expect(toggleTodo(1, false)(dispatch)).rejects.toThrow(
        "Gagal mengubah status todo"
      );

      // dipanggil 2x (update + rollback)
      expect(dispatch).toHaveBeenCalledTimes(2);
    });
  });
});