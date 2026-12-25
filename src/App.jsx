import React,{ useState } from 'react'
import Login from './components/login'
import Usercard from './Components/Usercard'
import Register from './Components/register'

const App = () => {

  const [toggle, setToggle] = useState(false)
  let [users, setUsers] = useState([])
  let [updateUserData, setUpdateUserData] = useState([])
  let [editIndex, setEditIndex] = useState(null)

  const handleDelete = (index) => {
    const newUsers= users.filter((user,i)=> i !==index );
    setUsers(newUsers);
  };

  const handleUpdate =(index)=>{
    setUpdateUserData(users[index]);
    setEditIndex(index);
  };


  
  return (
    <div>
      <Register setUsers={setUsers} setToggle ={setToggle} updateUserData={updateUserData} editIndex ={editIndex} setEditIndex={setEditIndex}/>
    <div className='flex flex-wrap '>
      {users.map((elem,index)=> <Usercard  key={index} user={elem} index={index} handleDelete={handleDelete} handleUpdate={handleUpdate}/>)}
    </div>
    </div>
  )
}

export default App
