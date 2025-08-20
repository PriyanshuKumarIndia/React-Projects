import { createSlice, nanoid } from "@reduxjs/toolkit";

export const todoSlice = createSlice({
    name: 'todos',
    initialState:[{
        id: nanoid(),
        text: 'Learn Redux Toolkit',
        completed: false
    }],
    reducers: {
        addTodo:(state, action) => {
            state.push({
                id: nanoid(),
                text: action.payload,
                completed: false
            });
        },
        removeTodo:(state, action) => {
            return state.filter(todo => todo.id !== action.payload);
        }
    }
})

export const { addTodo, removeTodo } = todoSlice.actions;
export default todoSlice.reducer;