import React from 'react'
import { useLocation } from 'react-router-dom'

export default function About() {
  const location=useLocation();
  return (
    <div>
        <h1>This is my About page</h1>
        <h2>Path:{location.pathname}</h2>
        <h2>Search:{location.search}</h2>
        <h2>Hash:{location.hash}</h2>

    </div>
  )
}
