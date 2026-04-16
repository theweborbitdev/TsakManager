import { useState } from 'react';
import Header from './components/Header'
import AddTask from './components/AddTask'
import ShowTask from './components/ShowTask'
import './App.css';

function App() {
  const [tasksList, setTasksList] = useState([]);
  const [task, setTask] = useState({ text: '' });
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
