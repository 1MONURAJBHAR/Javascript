import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {         //This "initialState" is also known as "state" 
  todos: [{ id: 1, text: "Hello wolrd" }],
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {    //Inside state, we get the updated state value in the store.
      const todo = {
        id: nanoid(),
        text: action.payload, //payload is an object containg info about --> id, text & etc. (text: action.payload <-- no need to write "action.payload.text" it will automatically extract the text by "text:" field)
      };
      state.todos.push(todo);
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
    },
    updateTodo: (state, action) => {
      const { id, text } = action.payload; // expecting payload like { id, text }
      const todo = state.todos.find((todo) => todo.id === id);
      if (todo) {
        todo.text = text; // update the text of the matched todo
      }
    },
  },
});

export const { addTodo, removeTodo, updateTodo } = todoSlice.actions;
export default todoSlice.reducer;



/*

What is createSlice?
createSlice is a shortcut function in Redux Toolkit that helps you:
Define a piece of state (like todos)--> "initialState",
Write functions (reducers) that change that state,
Automatically create actions for those reducers.
Think of it like:

"Hey Redux, I want to manage todos. Here’s how they should be added, removed, or updated."

🏗️ 2️⃣ initialState
const initialState = {
  todos: [{ id: 1, text: "Hello world" }],
};


This is the starting data for your app — before any user does something.
Right now, you start with one todo item:
[{ id: 1, text: "Hello world" }].

If you open your app, that’s what it will show first.

⚙️ 3️⃣ The Slice
export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => { ... },
    removeTodo: (state, action) => { ... },
    updateTodo: (state, action) => { ... },
  },
});

🔹 name: "todo
This gives your slice a label. Redux uses it to name actions like:
todo/addTodo
todo/removeTodo
todo/updateTodo

🔹 reducers
These are the functions that tell Redux how to change the state when actions happen.

🧩 4️⃣ Reducers (The real workers)
Let’s understand each one in plain English 👇

🟢 addTodo
addTodo: (state, action) => {
  const todo = {
    id: nanoid(),
    text: action.payload,
  };
  state.todos.push(todo);
}


action.payload → is the text of the new todo.
nanoid() → makes a unique ID.
state.todos.push(todo) → adds the new todo into the list.

✅ Example:
dispatch(addTodo("Learn Redux Toolkit"));


Now your state becomes:

todos: [
  { id: 1, text: "Hello world" },
  { id: "xyz123", text: "Learn Redux Toolkit" }
]

🔴 removeTodo
removeTodo: (state, action) => {
  state.todos = state.todos.filter((todo) => todo.id !== action.payload);
}


action.payload → is the ID of the todo you want to remove.
.filter() → removes the todo that matches that ID.

✅ Example:
dispatch(removeTodo("xyz123"));


Now your state removes that item.

🟡 updateTodo
updateTodo: (state, action) => {
  const { id, text } = action.payload;
  const todo = state.todos.find((todo) => todo.id === id);
  if (todo) {
    todo.text = text;
  }
}


action.payload → contains both id and new text.
.find() → searches for the todo with that ID.
If found, it changes its text.

✅ Example:
dispatch(updateTodo({ id: 1, text: "Learn React + Redux" }));
Now your todo with id: 1 changes text to "Learn React + Redux".

🧾 5️⃣ Exporting
export const { addTodo, removeTodo, updateTodo } = todoSlice.actions;
export default todoSlice.reducer;


This does two things:
1). Exports the actions so you can use them anywhere like:
dispatch(addTodo("New task"));

2). Exports the reducer (the main logic) to connect it to the store:
import todoReducer from './todoSlice';


🧩 6️⃣ Summary (in one line)
🗂️ createSlice bundles state, reducers, and actions together for a specific part of your app — making Redux easier and cleaner to use.*/