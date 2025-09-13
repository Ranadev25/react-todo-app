import React from 'react'
import Todo from './Todo/Todo'

const Todos = (props) => {
  return (
    <div className='w-[80%] min-md:w-[50%] max-h-[80vh] bg-[#333] p-2 rounded-lg overflow-y-auto text-white'>
      {
        props.todos.map((todo) =>
          <Todo
            key={todo.id}
            todos={todo.todo}
            id={todo.id}
            deleteTodo={props.removeTodo} />)
      }
    </div>
  )
}

export default Todos