import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Header() {

  function formhandler(e){
    e.preventDefault()
    const name = e.target.name.value
    const email = e.target.email.value

    const user ={name, email};
    console.log(user);
    fetch("http://localhost:4000/users",{
      method:"POST",
      headers:{
        'content-type': 'application/json'
      }
      , body: JSON.stringify(user)
    })
    .then(res => res.json())
    .then(data=>{
      console.log(data)
    })
  }
  return (
    <div>
      this is header
      <NavLink to="people">People data</NavLink>

      <div>
        <form onSubmit={formhandler}>
          <input type="text" name='name' />
          <input type="email" name='email' />
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  )
}
