export default function AddTask({ tasksList, setTasksList, task, setTask }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.text?.trim()) {
      return;
    }

    const date = new Date();
    const newTask = {
      id: date.getTime(),
      text: task.text.trim(),
      time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`
    };
    setTasksList([...tasksList, newTask]);
    setTask({ text: '' });
  };

  const handleChange = (e) => {
    setTask({ ...task, text: e.target.value });
  };

  return (
    <div className="container">
      <section className="add-task-section">
        <form className="add-task-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter task..."
            value={task.text || ''}
            onChange={handleChange}
            name="task"
            autoComplete="off"
            maxLength={25}
          />
          <button type="submit">Add Task</button>
        </form>
      </section>
    </div>
  )
}
