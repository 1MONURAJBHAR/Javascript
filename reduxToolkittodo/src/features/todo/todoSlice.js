import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todos: [{ id: 1, text: "Hello wolrd" }],
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),
        text: action.payload,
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

/**createSlice Overview
export const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: { ... }
})


createSlice: A Redux Toolkit function that automatically creates:
A slice of state (in this case, for todos)
The reducers (functions to modify that slice)
The actions (functions you can dispatch to trigger reducers)
name: 'todo' → The slice name. Redux uses this name to generate action types like todo/addTodo.
initialState → The starting state of your todo list, likely defined above as:

const initialState = {
  todos: []
}

🧩 2️⃣ Reducers Section
Reducers define how the state changes when certain actions are dispatched.

🟢 addTodo
addTodo: (state, action) => {
  const todo = {
    id: nanoid(),
    text: action.payload
  }
  state.todos.push(todo)
}


Purpose: Add a new todo item.
action.payload → The text of the new todo (e.g., "Buy milk").
nanoid() → Generates a unique id for each todo.
state.todos.push(todo) → Adds the new todo to the array.

✅ Example:
dispatch(addTodo("Learn Redux"))


After this, your state becomes:

todos: [
  { id: "abc123", text: "Learn Redux" }
]

🔴 removeTodo
removeTodo: (state, action) => {
  state.todos = state.todos.filter((todo) => todo.id !== action.payload)
}


Purpose: Delete a todo by its id.
action.payload → The id of the todo to remove.
filter() → Returns a new array without the matching todo.

✅ Example:

dispatch(removeTodo("abc123"))


Removes the todo whose id is "abc123".

🟡 updateTodo
updateTodo: (state, action) => {
  const { id, text } = action.payload;
  const todo = state.todos.find((todo) => todo.id === id);
  if (todo) {
    todo.text = text;
  }
}


Purpose: Edit an existing todo’s text.
action.payload → An object like { id, text }
find() → Locates the todo with the matching id.
todo.text = text → Updates that todo’s text.

✅ Example:
dispatch(updateTodo({ id: "abc123", text: "Learn Redux Toolkit" }))


Changes the todo with id "abc123" to have the new text.

⚙️ 3️⃣ What createSlice Generates
When you use createSlice, it automatically generates:
Action creators → functions like addTodo(), removeTodo(), updateTodo().
Reducer function → that you export to use in your Redux store.
You’d usually export them like this:

export const { addTodo, removeTodo, updateTodo } = todoSlice.actions;
export default todoSlice.reducer;
 */
