import { useState,useEffect } from 'react'
import './App.css'
import { Todoprovider } from './contexts';
import { TodoForm,TodoItem } from './components';

function App() {
  const [todos, setTodos] = useState([]);  //This "todos" takes an array, this array will contain multiple objects of single todo.

  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev]);
  };
  /**
   * What is the Spread Operator?
     The spread operator (...) is used to “unpack” (spread out) elements of an array or properties of an object.
     Think of it like opening a box and taking out all the items inside.
     (...)--> means “take everything inside and put it here.”
   * 
   * 
   * | Part                          | Meaning                                                                                                                        |
     | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
     | `{ id: Date.now(), ...todo }` | Creates a new todo object with a unique `id` (current timestamp) and spreads all properties from the `todo` object you passed. |
     | `...prev`                     | Spreads the previous todos into the new array.                                                                                 |
     | `[ newTodo, ...prev ]`        | Places the new todo at the **beginning** of the list (so latest appears first).                                                |
      */

  const updateTodo = (id, todo) => {
    setTodos((prev) =>
      prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, completed: !prevTodo.completed }
          : prevTodo
      )
    );
  };

  //get the Item
  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"));

    if (todos && todos.length > 0) {
      setTodos(todos);
    }
  }, []);

  //set the Item
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);


  return (
    <Todoprovider
      value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}
    >
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">
            Manage Your Todos
          </h1>
          <div className="mb-4">
            {/* Todo form goes here */}
            <TodoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {/*Loop and Add TodoItem here */}
            {todos.map((todo) => (
              <div key={todo.id} className="w-full">
                <TodoItem todo={todo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Todoprovider>
  );
}

export default App;