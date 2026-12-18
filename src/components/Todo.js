import './style.css';
function Todo({onDelete,todo}){
  return(
    <>
      <div className="todo-container">
        <span>{todo.task}</span>
        <button className='btn' id={todo.id} onClick={onDelete}>Delete</button>
      </div>
    </>
  )
}
export default Todo;