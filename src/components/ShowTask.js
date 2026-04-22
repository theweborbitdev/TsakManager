import 'bootstrap-icons/font/bootstrap-icons.css';
export default function ShowTask( { tasksList, setTasksList, task, setTask } ) {

  const handleEdit = (id) =>{
    const selectedTask = tasksList.find((todo) => todo.id === id);
    if (selectedTask) {
      setTask(selectedTask);
    }
  };

  const handleDelete = (id) => {
    const updatedTaskList = tasksList.filter( todo => todo.id !== id)
    setTasksList(updatedTaskList);

    if (task.id === id) {
      setTask({ text: '' });
    }

  };

  const handleClearAll = () => {
    setTasksList([]);
    setTask({ text: '' });
  };
  
  return (
    <div className="container">
      <section className="show-tasks-section">
        <div className="tasks-header">
          <div className="tasks-header-left">
            <span className="tasks-header-title">Tasks</span>
            <span className="task-count">{tasksList.length}</span>
          </div>
          <button className="clear-btn" onClick={handleClearAll}>Clear All</button>
        </div>
        <ul className="tasks-list">
          {tasksList.map((todo)=>(
            <li key={todo.id} className="task-item">
              <div className="task-content">
                <span className="task-name">{todo.text}</span>
                <span className="task-date">{todo.time}</span>
              </div>
              <div className="task-actions">
                <i onClick={()=> handleEdit(todo.id)} className="bi bi-pencil"></i>
                <i onClick={()=> handleDelete(todo.id)} className="bi bi-trash" ></i>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
