import { useState } from 'react';
import Header from './components/Header'
import AddTask from './components/AddTask'
import ShowTask from './components/ShowTask'
import './App.css';

function App() {
  const [tasksList, setTasksList] = useState([]);
  return (
    <div className="App">
      <Header />
      <AddTask tasksList={tasksList} setTasksList={setTasksList} />
      <ShowTask tasksList={tasksList} setTasksList={setTasksList} />
    </div>
  );
}

export default App;
