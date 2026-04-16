export default function AddTask({ tasksList, setTasksList, task, setTask }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const date = new Date();
    const newTask = {id: date.getTime(),
       name: e.target.task.value,
        time :`${date.toLocaleTimeString()} ${date.toLocaleDateString()}`}
    setTasksList([...tasksList, newTask]);
    e.target.task.value = ''; 
    
  };


  return (
    <div className="container">
      <section className="add-task-section">
        <form className="add-task-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Enter task..." value={task.name} name="task" autoComplete="off" maxLength={25} />
          <button type="submit">Add Task</button>
        </form>
      </section>
    </div>
  )
}
