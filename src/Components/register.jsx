import { useState , useEffect } from 'react';
const Register = ({setToggle,setUsers ,updateUserData,editIndex,setEditIndex})=> {
  let [formData, setFormData] = useState({
    name:"",
    email:"",
    image:""
  })

  useEffect(() => {
    if (updateUserData) {
      setFormData(updateUserData);
    }
  }, [updateUserData]);


  let handlechange =(e)=>{
    let{name ,value}=e.target
    setFormData({...formData ,[name]:value})
  };

  let handleDelete=(id)=>{
    let deleteUser = formData.filter((index)=>index.id !== id)
    setFormData(deleteUser)
  }

  let handlesubmit =(e)=>{
    e.preventDefault();

    if (editIndex !== null) {
      setUsers((prev) => {
        const updatedUsers = [...prev];
        updatedUsers[editIndex] = formData;
        return updatedUsers;
      });
      setEditIndex(null)
    } else {
      setUsers((prev) => [...prev, formData]);
    }
    setFormData({
      name:"",
      email:'',
      image:""
    })
    
  }
  return (
    <div className="h-screen  flex flex-col justify-center items-center bg-blue-100">

      <form  onSubmit={handlesubmit} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md flex flex-col gap-4">

        <h1 className="text-2xl font-bold text-center">
          Registration
        </h1>

        <input 
          value={formData.name}
          type="text"
          name="name"
          placeholder="Enter your name"
          className="border p-3 rounded-md outline-none"
          onChange={handlechange}
        />

        

        <input
          value={formData.email}
          type="email"
          name="email"
          placeholder="Enter your email"
          className="border p-3 rounded-md outline-none"
          onChange={handlechange}
        />

        
        <input 
          value={formData.image}
          type="url"
          name="image"
          placeholder="image"
          className="border p-3 rounded-md outline-none"
          onChange={handlechange}
        />

        <button
          type="submit"
          className="bg-amber-600 text-white p-3 rounded-md hover:bg-amber-600"
        >
          {editIndex ===null && "Create User"}
          {editIndex !== null && "update User"}
        </button>

      </form>
    
    </div>
  );
};

export default Register;