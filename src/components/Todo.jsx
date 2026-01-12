import React from 'react'
import Todoitem from './Todoitem.jsx'

const Todo = ({ addtask, input, setInput, task, deletetask }) => {
  return (
    <div className="flex flex-col gap-4 max-w-md mx-auto mt-10">
        <div className="bg-green-500 text-white p-4 rounded-lg flex justify-center">todo app</div>
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} className="border-4 p-2 rounded-lg" placeholder="Add a new task" />
        <button onClick={addtask} className="bg-blue-500 text-white p-2 rounded-lg">Add Task</button>
     <div className="border-4 w-120 h-130 bg-green-500 flex flex-col p-4 gap-4 max-w-md mx-auto mt-10">
       {task.map((t, index) => (
         <Todoitem
           key={index}
           text={t}
           onDelete={() => deletetask(index)}
         />
       ))}
     </div>

    </div>
  )
}

export default Todo
