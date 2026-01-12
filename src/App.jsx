import React from 'react'
import './App.css'
import Todo from './components/Todo.jsx'
import Todoitem from './components/Todoitem.jsx'
import { useState } from 'react'




const App = () => {
  const [task, setTask] = useState([]);
const [input, setInput] = useState("");
const addtask = () => {
  if(input.trim() === "") return;
  setTask([...task, input]);
  setInput("");

}
const deletetask = (index) => {
    const newTasks = task.filter((_, i) => i !== index)
    setTask(newTasks)
  }


  return (
    <div className='h-full w-full bg-blue-400'>

       <Todo 
       addtask={addtask}
        input={input}
        setInput={setInput}
        task={task}
        deletetask={deletetask}
       />
    </div>
  )
}

export default App
