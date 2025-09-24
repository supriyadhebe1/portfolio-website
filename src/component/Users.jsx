import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export default function Users() {
    const {id}=useParams()
    const navigate=useNavigate()
  return (
    <div>

        <button onClick={()=>navigate(-1)}>Back</button>

        <h2>User id is {id}</h2>
      
    </div>
  )
}
