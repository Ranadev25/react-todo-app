import React from 'react'

const todo = (props) => {
  const { title, desc } = props.todos;
  const { id } = props;
  
  const hendelid = (id) => {
    props.deleteTodo(id)
  }
  return (
    <div className='flex justify-between items-center bg-[#222] rounded-lg mb-1 p-2 hover:bg-[#111] text-white'>
      <div>
        <h1>{title}</h1>
        <p className='text-[13px] opacity-70'>{desc}</p>
      </div>
      <button className='text-red-500' onClick={()=>{hendelid(id)}}>
        delete
      </button>
    </div>
  )
}

export default todo