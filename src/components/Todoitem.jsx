import React from 'react'

const Todoitem = ({ text, onDelete }) => {
  return (
   
      <div className="h-30 w-100 bg-gray-100 flex items-center justify-between p-4 border-b">
        <span className="text-lg">{text}</span>
        <button onClick={onDelete} className="bg-red-500 text-white p-2 rounded-lg">Delete</button>
      </div>
   
  )
}

export default Todoitem
