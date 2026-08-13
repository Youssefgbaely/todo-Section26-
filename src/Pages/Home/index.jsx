import Navbar from "../../Component/Navbar";
import TodoInput from "../../Component/TodoInput";
import TodoList from "../../Component/TodoList";


export default function Home() {
  return (
    <div className="page gap-10">
      <Navbar/>
      <h1 className="text-3xl font-bold">Welcome Youssef</h1>
      <TodoInput/>
      <TodoList/>
    </div>
  )
}
