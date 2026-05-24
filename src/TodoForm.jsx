import React, { useState } from 'react'

const TodoForm = ({addTodo}) => {

    const [value,setValue]=useState("")

    const handleSubmit =() =>{
        e.preventDefault();
        console.log(value);
        
    }

  return (
    <div>
      <form className='TodoForm' onSubmit={handleSubmit}>
        <input type="text" className='todo-input' value={value} placeholder='What is the task Today' onClick={() =>setValue(e.target.value)} />
        <button type='submit' className="todo-btn">Add Task</button>
      </form>
    </div>
  )
}

export default TodoForm
