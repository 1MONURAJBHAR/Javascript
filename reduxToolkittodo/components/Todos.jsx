import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeTodo, updateTodo } from "../src/features/todo/todoSlice";

function Todos() {
  const todos = useSelector((state) => state.todos);  //Import the todos array from the "state" i.e: from the store of redux 
  const dispatch = useDispatch();

  // Tracks which todo is currently being edited
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleEditClick = (todo) => {
    setEditId(todo.id); // Mark the todo as being edited
    setEditText(todo.text); // Fill input with existing text
  };

  const handleUpdate = () => {
    if (editText.trim() === "") return; // Avoid empty updates
    dispatch(updateTodo({ id: editId, text: editText })); // Dispatch update
    setEditId(null); // Close edit mode
    setEditText("");
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Todos</h2>

      <ul className="list-none">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded"
          >
            {editId === todo.id ? (
              // Editing Mode
              <>
                <input
                  type="text"
                  value={editText} // Fill input with existing text
                  onChange={(e) => setEditText(e.target.value)}   //Add the new text
                  className="text-white px-2 py-1 rounded"
                />
                <button
                  onClick={handleUpdate}
                  className="ml-2 text-white bg-green-500 border-0 py-1 px-4 rounded hover:bg-green-600"
                >
                  Save
                </button>
              </>
            ) : (
              // Normal View Mode
              <>
                <span className="text-white">{todo.text}</span>

                <div className="flex gap-2">
                  {/**Edit a button */}
                  <button
                    onClick={() => handleEditClick(todo)}
                    className="text-white bg-blue-500 border-0 py-1 px-4 rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>

                  {/*Remove a button */}
                  <button
                    onClick={() => dispatch(removeTodo(todo.id))}
                    className="text-white bg-red-500 border-0 py-1 px-4 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todos;



/**What is key in React?
In React, when you render a list (using .map()),
React needs a way to uniquely identify each item.
That’s what the key prop is for.

🧩 Why React needs it
Imagine you have a list of todos:

[
  { id: 1, text: "Learn Redux" },
  { id: 2, text: "Build Todo App" }
]


When React re-renders the list (for example, after adding or deleting a todo),
it uses the key to figure out which items changed, which stayed, and which are new.
This makes updates fast and accurate.

✅ Example
{todos.map((todo) => (
  <li key={todo.id}>{todo.text}</li>
))}


key={todo.id} → gives each <li> a unique identity.
When a todo is added, updated, or deleted:
React compares keys to update only the changed elements.
This avoids unnecessary re-rendering. */
////////////////////////////////////////////////////////////////////////////////////


/**Step-by-step explanation
useSelector
→ It’s a React-Redux hook that lets your React component read data from the Redux store.

(state) => state.todos
→ This is a function that tells Redux which part of the store you want to access.
state means the entire Redux store (the global state object).
state.todos means “from that global store, give me the todos array.”

const todos = ...
→ The variable todos will now hold whatever is inside your Redux store under todos. 


//////////////////////////////////////////////////////////////////////////////////////////////////
Simple Explanation of "useDispatch()"
useDispatch() is a React-Redux hook that gives you access to the dispatch function.
The dispatch function is what you use to send actions to the Redux store.

⚙️ What does that mean?
Redux works like this:
You have a store that holds your data (like all your todos).
You can only change that data by sending an action to the store.
You send (or dispatch) that action using the dispatch() function.



EXAMPLE
If you have an action like:
removeTodo(1)

Then you send it to the store using:
dispatch(removeTodo(1));


That tells Redux:
“Hey Redux! Please run the removeTodo logic and update the state.”

💡 Real-life Example in your code
const dispatch = useDispatch();

<button onClick={() => dispatch(removeTodo(todo.id))}>
  Delete
</button>


When you click the button:
The removeTodo action is dispatched.
The Redux store updates (removes that todo).
Your UI automatically re-renders to show the new todo list.*/