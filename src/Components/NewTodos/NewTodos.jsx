import React, { useState } from 'react'

const NewTodos = ({hendelTodo}) => {

  const [todo,setTodo] = useState({title: "",desc:""})

  const hendelchinge = (event) => {
    const name = event.target.name;
    setTodo((oldTodo) => {
      return { ...oldTodo,[name]: event.target.value}
    })
  }

  const hendelSubmit = (event) => {
    event.preventDefault()
    hendelTodo(todo)
    setTodo({ title: "", desc: "" })
  }


  return (
    <form className='w-[80%]  min-md:w-[50%] mb-4 bg-[#333] rounded-lg p-2' onSubmit={hendelSubmit}>
      <div className='flex justify-between items-center w-[100%] mb-4'>
        <label className='w-[20%] ' htmlFor="title">Title: </label>
        <input className='bg-white w-[100%] rounded-lg text-black px-3 text-[20px] py-1' type="text" name="title" id="title" value={todo.title} onChange={hendelchinge} />
      </div>
      <div className='flex justify-between items-center w-[100%]'>
        <label className='w-[20%]' htmlFor="desc">Desc: </label>
        <textarea className='bg-white w-[100%] rounded-lg text-black px-3 text-[20px] ' type="text" name="desc" id="desc" value={todo.desc} onChange={hendelchinge} />
      </div>
      <button className='bg-amber-500 hover:bg-amber-300  w-[83%] ml-[17%] mt-3 py-1 rounded-lg text-black' type="submit">Add Todo</button>
    </form>
  )
} 

export default NewTodos