import { useState } from 'react'
import './App.css'
import Navbar from './Components/Nav/Navbar'
import Hero from './Components/Hero/Hero'
import TechBanner from './Components/TechBanner/TechBanner'
import FloatingCtas from './Components/FloatingCtas/FloatingCtas'
import About from './Components/About/About'
import Project from './Components/Projects/Project'
import Contact from './Components/Contact/Contact'



function App() {


  return (
    <div className='portfolio-body'>
    <Navbar />
    <FloatingCtas />
    <Hero />
    <TechBanner />
    <About />
    <Project />
    <Contact />
    </div>
  )
}

export default App
