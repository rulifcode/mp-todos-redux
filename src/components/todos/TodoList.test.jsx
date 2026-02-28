import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { toast } from "react-toastify";
import TodoItem from "./TodoItem";

// ==========================
// MOCK DISPATCH
// ==========================
const mockDispatch = jest.fn();

jest.mock("react-redux", () => ({
  useDispatch: () => mockDispatch,
}));

// ==========================
// MOCK THUNK
// ==========================
const mockToggle = jest.fn((id) => ({
  type: "TOGGLE_TODO_SUCCESS",
  payload: id,
}));

const mockDelete = jest.fn((id) => ({
  type: "DELETE_TODO_SUCCESS",
  payload: id,
}));

jest.mock("../../redux/todos/todoThunk", () => ({
  toggleTodo: (id) => mockToggle(id),
  deleteTodo: (id) => mockDelete(id),
}));

// ==========================
// MOCK TOAST
// ==========================
jest.mock("react-toastify", () => ({
  toast: {
    success: jest.fn(),
    info: jest.fn(),
    error: jest.fn(),
  },
}));

// ==========================
// MOCK ConfirmModal
// ==========================
jest.mock("../ui/ConfirmModal", () => ({
  __esModule: true,
  default: ({ isOpen, onConfirm }) =>
    isOpen ? <button onClick={onConfirm}>Confirm Delete</button> : null,
}));

describe("TodoItem Component (Jest)", () => {
  const mockTodo = {
    id: 1,
    title: "Belajar Testing",
    completed: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // ==========================
  // TOGGLE TEST
  // ==========================
  it("dispatch toggle when clicked", async () => {
    render(<TodoItem todo={mockTodo} />);

    await userEvent.click(screen.getByText("Belajar Testing"));

    expect(mockToggle).toHaveBeenCalledWith(1);
    expect(mockDispatch).toHaveBeenCalled();
    expect(toast.success).toHaveBeenCalledWith("Todo selesai 🎉");
  });

  // ==========================
  // DELETE TEST
  // ==========================
  it("opens modal and deletes todo", async () => {
    render(<TodoItem todo={mockTodo} />);

    // buka modal
    await userEvent.click(screen.getAllByRole("button")[0]);

    // klik confirm
    await userEvent.click(screen.getByText("Confirm Delete"));

    expect(mockDelete).toHaveBeenCalledWith(1);
    expect(mockDispatch).toHaveBeenCalled();
    expect(toast.info).toHaveBeenCalledWith("Todo berhasil dihapus!");
  });
});