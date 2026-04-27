import React, { useState } from 'react'
import { useLoaderData } from 'react-router-dom'

export default function Users() {
    const loadedDaata = useLoaderData();

    const [users, setuser]=useState(loadedDaata)

    const handleDelete =(id)=>{
        console.log(id)

        fetch(`http://localhost:4000/users/${id}`,
           {
             method:"DELETE"
           })
            .then(res=>res.json())
            .then(data=> {
                console.log(data)
                if(data.deletedCount>0){
                    alert("deleted")
                    const remaining = users.filter(user => user._id !== id)
                    setuser(remaining);
                }
            })
        
    }
  return (
    <div>
      <h2>{users.length}</h2>
      {
        users.map(user=><p key={user._id}>{user.name} || {user._id}  <button onClick={()=>handleDelete(user._id)}>X</button></p>)
      }
    </div>
  )
}

// crud
// c= create, r= read, u= update, d= delete
