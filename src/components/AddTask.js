export default function AddTask({ tasksList, setTasksList }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const date = new Date();
    const newTask = {id: date.getTime(),
       text: e.target.task.value,
        time :`${date.toLocaleTimeString()} ${date.toLocaleDateString()}`}
    setTasksList([...tasksList, newTask]);
    e.target.task.value = '';
    
  };


  return (
    <div className="container">
      <section className="add-task-section">
        <form className="add-task-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Enter task..." name="task" autoComplete="off" maxLength={25} />
          <button>Add Task</button>
        </form>
      </section>
    </div>
  )
}
