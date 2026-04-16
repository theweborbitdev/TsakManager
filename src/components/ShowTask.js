import 'bootstrap-icons/font/bootstrap-icons.css';
export default function ShowTask( { tasksList, setTasksList } ) {
  
  return (
    <div className="container">
      <section className="show-tasks-section">
        <div className="tasks-header">
          <div className="tasks-header-left">
            <span className="tasks-header-title">Tasks</span>
            <span className="task-count">{tasksList.length}</span>
          </div>
          <button className="clear-btn" onClick={() =>setTasksList([])}>Clear All</button>
        </div>
        <ul className="tasks-list">
          {tasksList.map((task)=>(
            <li key={task.id} className="task-item">
              <div className="task-content">
                <span className="task-text">{task.text}</span>
                <span className="task-date">{task.time}</span>
              </div>
              <div className="task-actions">
                <i className="bi bi-pencil"></i>
                <i className="bi bi-trash"></i>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
