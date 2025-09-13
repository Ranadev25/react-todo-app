import React, { useState } from 'react'
import Todos from './Todos/Todos'
import NewTodos from './NewTodos/NewTodos'
import { v4 as uuidv4 } from 'uuid';




const Home = () => {

  const [todos,setTodos] = useState([])

  const hendelTodo = (todo) => {

    setTodos((newtodo) => {
      return[...newtodo,{id:uuidv4(),todo}]
    })
    
  }

  const deleteTodo = (id) => {
    
    setTodos((prev) => {
      const filterTodo = prev.filter(todo => todo.id !== id)
      return filterTodo;
      
    })
 }

  return (
    <div className='w-[100%] bg-[#444] mx-auto flex justify-center items-center min-h-[100vh] flex-col text-white' >
      <h1 className='font-bold text-[23px] mb-4'>Todo App</h1>
      <NewTodos hendelTodo={hendelTodo} />
      <Todos todos={todos} removeTodo={deleteTodo} />
    </div>
  )
}

export default Home