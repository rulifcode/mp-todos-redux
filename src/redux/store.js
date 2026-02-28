import { createStore, applyMiddleware, combineReducers } from "redux";
import { thunk } from "redux-thunk";
import todoReducer from "./todos/todoSlice";

//root reducer untuk mengambil semua reducer yang ada diaplikasi, disini saya hanya memiliki satu reducer yaitu todoReducer
const rootReducer = combineReducers({
  todos: todoReducer,
});
//bagian untuk membuat store redux dengan menggabungkan reducer dan menambahkan middleware thunk untuk menangani action asingkron
const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;
 