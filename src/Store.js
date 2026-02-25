import { configureStore, createSlice } from "@reduxjs/toolkit";


const Todo = JSON.parse(localStorage.getItem("todos") || "[]");

const TodoSlice = createSlice({
  name: "todo",
  initialState: Todo,
  reducers: {
    addTodo: (state, action) => {
      state.push({
        id: Date.now(),
        text: action.payload,
        completed: false
      });
    },
    deleteTodo: (state, action) => {
      return state.filter((todo) => todo.id !== action.payload);
    },
    completedTodo:(state,action)=>{
      const todo = state.find((todo)=> todo.id === action.payload)
      if(todo){
        todo.completed = !todo.completed;
      }

    }
  },
});

const store = configureStore({
  reducer: {
    todo1: TodoSlice.reducer,
  },
});
export const { addTodo, deleteTodo,completedTodo } = TodoSlice.actions;
export default store;