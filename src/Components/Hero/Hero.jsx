import React from 'react'
import "./Hero.css"
import resume from "../../assets/WebDeveloperResumeCurrent.pdf"
import heroPortriat from "../../assets/portfolio-portriat.webp"
import { FaDownload } from "react-icons/fa";
import { FaRegFolderOpen } from "react-icons/fa6";


const Hero = () => {
  return (
    <div  className="hero-container" id="top">
      <div className="text-section-container">
        <div className="hero-text-section">
          
          <h1 className="hero-main-heading">Hello</h1>
          <p className="hero-text">I'm Ryan</p>
          <h2 className="hero-sub-heading">Full Stack Developer</h2>
            <div className="dual-btn-container">
            <a className="filledBtn" href="#projects"><FaRegFolderOpen /> Veiw Projects</a>
            <a className="outlinedBtn" href={resume} download="WebDeveloperResumeCurrent.pdf"><FaDownload /> Download CV</a>
            </div>
        </div>  
      </div>
      <div className="image-section-container">
    <img src={heroPortriat} alt="Ryan Berta proffessional web developer" />
      </div>

    </div>
  )
}

export default Hero