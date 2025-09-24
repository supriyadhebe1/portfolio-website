import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function Pprojects() {
  return (
    <div>
        <h2>List of all projects</h2>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           
        <nav>
            <Link to='personalprojects'> Personal Projects</Link>
            <Link to='groupprojects'> Group Projects</Link>
            <Link></Link>

        </nav>
        <Outlet/>



      
    </div>
  )
}
