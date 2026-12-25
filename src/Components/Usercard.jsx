import React from 'react'

const Usercard = ({user,handleDelete,index,handleUpdate}) => {
  return (
    <div className='p-4 w-55 flex flex-col flex-wrap m-10 border border-gray-500 rounded gap-5'>
      <div className='h-40 w-45 border rounded-2xl overflow-hidden'>
        <img className='h-full w-full' src={user.image} alt="" />
      </div>
     <div>
         <h1>NAME-{user.name}</h1>
         <p>EMAIL-{user.email}</p>
     </div>
     <div className='flex justify-between'>
     <button  onClick= {()=>handleDelete(index)} className=' bg-blue-600 p-3 border-zinc-200 rounded-2xl'>Delete</button>
     <button  onClick= {()=>handleUpdate(index)} className='bg-amber-800 p-3 rounded-2xl'>Edit</button>
     </div>
    </div>
  )
}

export default Usercard
