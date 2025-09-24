

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './component/Navbar'
import About from './component/About'
import Pprojects from './component/Pprojects'
import PersonalProjects from './component/PersonalProjects'
import Home from './component/home'
import GroupProjects from './component/GroupProjects'
import Pagenotfound from './Pagenotfound'
import Users from './component/Users'

function App() {
 
  return (
    
    <BrowserRouter>
    <h1>Portfolio</h1>
      <Navbar/>
      
        
   <Routes>
  <Route path="/home" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="/projects" element={<Pprojects />}>
    <Route path="personalprojects" element={<PersonalProjects />} />
    <Route path="groupprojects" element={<GroupProjects />} />

  </Route>

  <Route path='/users/:id' element={<Users />}/>
    <Route path='/users/:id' element={<Users/>}/>


  <Route path="*" element={<Pagenotfound />} />

    
      

      <Route path='*' element={<Pagenotfound/>}/>



    </Routes>
    
    </BrowserRouter>
    
  )
}

export default App

