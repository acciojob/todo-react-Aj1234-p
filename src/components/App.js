import { useState } from "react";
import Todo from './Todo';
import './style.css';
function App(){
  const [todos,setToDo] = useState([]);
  const [task,setTask] = useState("");
  function handleClick(){
    setToDo(prev=> [...prev,{id:crypto.randomUUID() ,task:task}])
    setTask("");
  }
  function handleDelete(e){
   setToDo(prev=>prev.filter(task=>task.id!=e.target.id))
  }
  return(
    <>
    <div className="main-container">
      <input type="text" value={task} className="input-container" onChange={(e)=> setTask(e.target.value)}/>
      <button className="btn" onClick={handleClick}>Add Todo</button>
    </div>
      {todos.length>0 && todos.map(todo=> <Todo key={todo.id} onDelete={handleDelete} todo={todo}/>)}
    </>
  )
}
export default App;