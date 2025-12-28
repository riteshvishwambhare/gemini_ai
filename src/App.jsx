import { useState } from 'react'
import React from 'react'
import './App.css'
import SideBar from './sideBar/SideBar'
import Main from './main/Main'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <SideBar/>
      <Main/>
    </>
  )
}

export default App
