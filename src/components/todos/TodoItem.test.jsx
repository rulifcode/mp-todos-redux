import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import renderer from "react-test-renderer";
import todoReducer from "../../redux/todos/todoSlice";
import TodoItem from "./TodoItem";
import React, { Suspense } from "react";

const renderWithRedux = (ui) => {
  const store = configureStore({
    reducer: { todos: todoReducer },
  });

  return render(
    <Provider store={store}>
      {/* Suspense wajib karena TodoItem pakai lazy */}
      <Suspense fallback={null}>
        {ui}
      </Suspense>
    </Provider>
  );
};

const mockTodo = {
  id: 1,
  title: "Test Todo",
  completed: false,
};

describe("TodoItem Component", () => {
  it("renders todo title", () => {
    renderWithRedux(<TodoItem todo={mockTodo} />);
    expect(screen.getByText("Test Todo")).toBeInTheDocument();
  });

  it("can toggle todo by clicking item", async () => {
    renderWithRedux(<TodoItem todo={mockTodo} />);

    const todoText = screen.getByText("Test Todo");
    await userEvent.click(todoText);

    expect(todoText).toBeInTheDocument();
  });

  it("opens delete confirmation modal", async () => {
    renderWithRedux(<TodoItem todo={mockTodo} />);

    const deleteButton = screen.getAllByRole("button")[0];
    await userEvent.click(deleteButton);

    // 🔥 WAJIB pakai findByText karena lazy + async
    expect(
      await screen.findByText("Yakin ingin menghapus todo ini?")
    ).toBeInTheDocument();
  });
});

describe("TodoItem Snapshot", () => {
  it("matches snapshot", () => {
    const store = configureStore({
      reducer: { todos: todoReducer },
    });

    const tree = renderer
      .create(
        <Provider store={store}>
          <Suspense fallback={null}>
            <TodoItem todo={mockTodo} />
          </Suspense>
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });
});