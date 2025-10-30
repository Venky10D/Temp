import { useState } from 'react'
import './App.css'
import logo from './assets/logo.png'

function App() {
  return (
    <>
      <img src={logo} alt="Logo" className="logo" />
      <div className="container">
        <div className="rectangle rectangle-left"></div>
        <div className="rectangle rectangle-right"></div>
      </div>
    </>
  )
}

export default App
