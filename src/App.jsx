import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Count from './components/Count'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Profile from './components/Profile'
import Nav from './components/Nav'
import Footer from './components/Footer'


function App() {
  
  
  return (
    <>
      <div>
        <h1>Hola desde react</h1>
        <BrowserRouter>
          <Nav/>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/Count' element={<Count/>}/>
            <Route path='/Profile' element={<Profile/>}/>
          </Routes>

          <Footer/>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
