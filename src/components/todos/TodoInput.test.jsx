import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import TodoInput from "./TodoInput";

// 🔥 mock dispatch
const mockDispatch = jest.fn(() => Promise.resolve());

// 🔥 mock react-redux
jest.mock("react-redux", () => {
  const actual = jest.requireActual("react-redux");
  return {
    ...actual,
    useDispatch: () => mockDispatch,
  };
});

// 🔥 mock toast
jest.mock("react-toastify", () => ({
  toast: {
    warning: jest.fn(),
    success: jest.fn(),
    error: jest.fn(),
  },
}));

// dummy store
const store = configureStore({
  reducer: () => ({}),
});

describe("TodoInput Component (Jest)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders input and button", () => {
    render(
      <Provider store={store}>
        <TodoInput />
      </Provider>
    );

    expect(
      screen.getByPlaceholderText("Tambahkan tugas baru")
    ).toBeInTheDocument();

    expect(screen.getByText("Tambah")).toBeInTheDocument();
  });

  it("shows warning toast if title is empty", async () => {
    const { toast } = require("react-toastify");

    render(
      <Provider store={store}>
        <TodoInput />
      </Provider>
    );

    await userEvent.click(screen.getByText("Tambah"));

    expect(toast.warning).toHaveBeenCalledWith(
      "Judul tidak boleh kosong!"
    );
  });

  it("dispatches addTodo and shows success toast", async () => {
    const { toast } = require("react-toastify");

    render(
      <Provider store={store}>
        <TodoInput />
      </Provider>
    );

    await userEvent.type(
      screen.getByPlaceholderText("Tambahkan tugas baru"),
      "Belajar Redux"
    );

    await userEvent.click(screen.getByText("Tambah"));

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalled();
      expect(toast.success).toHaveBeenCalledWith(
        "Todo berhasil ditambahkan!"
      );
    });
  });
});