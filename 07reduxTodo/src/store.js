import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./features/todoSlice";
import catReducer from "./features/catSlice";

export const store = configureStore({
  reducer: {
    todos: todoReducer, 
    cats: catReducer, 
  },
});
