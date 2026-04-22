export default function AddTask({ tasksList, setTasksList, task, setTask }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.text?.trim()) {
      return;
    }

    const date = new Date();
    const formattedTime = `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`;

    if (task.id) {
      const updatedTaskList = tasksList.map((todo) =>
        todo.id === task.id
          ? { ...todo, text: task.text.trim(), time: formattedTime }
          : todo
      );
      setTasksList(updatedTaskList);
      setTask({ text: '' });
      return;
    }

    const newTask = {
      id: date.getTime(),
      text: task.text.trim(),
      time: formattedTime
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
          <button type="submit">{task.id ? 'Update Task' : 'Add Task'}</button>
        </form>
      </section>
    </div>
  )
}
