import React, { useState} from 'react'
import { useTodo } from '../contexts';

function TodoItem({ todo }) {  //Importing todo in destructured form {todo}-->"{id, todo, Completed}"

    const [isTodoEditable, setisTodoEditable] = useState(false)
    const [todoMsg, setTodoMsg] = useState(todo.todo)
    const { updateTodo, deleteTodo, toggleComplete } = useTodo();

    const editTodo = () => {
        updateTodo(todo.id, { ...todo, todo: todoMsg });
        setisTodoEditable(false)
    }

    const toggleCompleted = () => {
        toggleComplete(todo.id)
    }

  return (
    <div
      className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${
        todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
      }`}
    >
      <input
        type="checkbox"
        className="cursor-pointer"
        checked={todo.completed}
        onChange={toggleCompleted}
      />

      <input
        type="text"
        className={`border outline-none w-full bg-transparent rounded-lg ${
          isTodoEditable ? "border-black/10 px-2" : "border-transparent"
        } ${todo.completed ? "line-through" : ""}`}
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        readOnly={!isTodoEditable}
      />
      {/* Edit, Save Button */}
      <button
        className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
        onClick={() => {
          if (todo.completed) return;

          if (isTodoEditable) {
            editTodo();
          } else setisTodoEditable((prev) => !prev);
        }}
        disabled={todo.completed}
      >
        {isTodoEditable ? "📁" : "✏️"}   
      </button>
      {/* Delete Todo Button */}
      <button
        className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
        onClick={() => deleteTodo(todo.id)}
      >
        ❌
      </button>
    </div>
  );
}

export default TodoItem;












/**isTodoEditable? */
/**In your code, the function that toggles the value of isTodoEditable is not a separate named function, 
 * but rather an inline function defined inside the onClick handler of the ✏️ / 📁 button:
Here’s the relevant part:

<button
  ...
  onClick={() => {
    if (todo.completed) return;

    if (isTodoEditable) {
      editTodo();
    } else setisTodoEditable((prev) => !prev);
  }}
  disabled={todo.completed}
>
  {isTodoEditable ? "📁" : "✏️"}   
</button>

🔍 Breakdown:
The arrow function passed to onClick runs when you click the button.
It first checks if the todo is completed (if (todo.completed) return;) — if yes, it stops there.
Then it checks:

if (isTodoEditable) {
  editTodo();
} else setisTodoEditable((prev) => !prev);


If isTodoEditable is true, it calls editTodo() (to save the changes).
If isTodoEditable is false, it calls:
setisTodoEditable((prev) => !prev);


which flips the boolean value — i.e. toggles it.

✅ So, the exact statement responsible for toggling is:
setisTodoEditable((prev) => !prev);


This line changes:
false → true (entering edit mode)
true → false (exiting edit mode)

👉 In short:
setisTodoEditable((prev) => !prev) is the function call that actually toggles the value of isTodoEditable. */