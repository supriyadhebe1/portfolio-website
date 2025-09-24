import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate=useNavigate()
  return (
    <div>
        <h1>Hello this is my home page </h1>
        <button onClick={()=>navigate('/projects')}>Go to my projects</button>
      
    </div>
  )
}
