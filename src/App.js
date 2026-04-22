import { useEffect, useState } from 'react';
import Header from './components/Header'
import AddTask from './components/AddTask'
import ShowTask from './components/ShowTask'
import './App.css';

function App() {
  const [tasksList, setTasksList] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tasklist")) || [];
    } catch (error) {
      return [];
    }
  });
  const [task, setTask] = useState({ text: '' });

useEffect(() => {
  localStorage.setItem("tasklist", JSON.stringify(tasksList));
}, [tasksList]);


  return (
    <div className="App">
      <Header />
      <AddTask tasksList={tasksList}
       setTasksList={setTasksList}
       task ={task}
       setTask={setTask}
       />
      <ShowTask tasksList={tasksList}
       setTasksList={setTasksList}
       task ={task}
       setTask={setTask}
       />
    </div>
  );
}

export default App;
