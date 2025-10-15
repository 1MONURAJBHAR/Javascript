import './App.css'
import AddTodo from '../components/AddTodo'
import Todos from '../components/Todos'
import { useSelector } from "react-redux";

function App() {
  // ✅ Get todos from the Redux store
  const todos = useSelector((state) => state.todos);

  return (
    <>
      <h1>Learn about redux toolkit</h1>
      <AddTodo />
      <Todos />
    </>
  );
}

export default App
