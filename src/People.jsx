import React from 'react'
import { useLoaderData } from 'react-router-dom'

export default function People() {
   const data= useLoaderData()
   console.log(data)
  return (
    <div>
      this 
    </div>
  )
}
