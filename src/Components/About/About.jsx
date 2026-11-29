import { GoPeople } from "react-icons/go";
import { GiGraduateCap } from "react-icons/gi";
import { FaCode } from "react-icons/fa";
import { HiOutlineComputerDesktop } from "react-icons/hi2";



import "./About.css"
import aboutImg from "../../assets/about-section-img.webp"

const About = () => {
  return (
    <>
    <div id="about" className="about-section-container">
        <div className="about-aside">
            <img src={aboutImg} alt="About image" />
        </div>
        <div className="about-main">
              <h2 className="about-title">About <span id="about-me" style={{ fontFamily:"'Ephesis'", marginLeft:"5px"}} className="accent">Me</span></h2>
              <p>I'm a Front-End Web Developer passionate about creating modern, responsive, and user-friendly digital experiences. With a background in Web Design and Development and over four years of experience building websites, I enjoy bringing ideas to life through clean code, thoughtful design, and attention to detail. My experience includes working with HTML, CSS, JavaScript, React, and WordPress, along with developing and maintaining custom websites for businesses across various industries.</p>
              <p>I'm always looking for opportunities to expand my knowledge and grow as a developer. Currently, I'm strengthening my skills in full-stack development, exploring backend technologies, and gaining hands-on experience with AWS and modern development tools. I enjoy solving problems, learning new technologies, and building projects that make a meaningful impact. My goal is to continue growing as a developer while creating digital experiences that are both functional and visually engaging.</p>
        </div>
    </div>
    <div className="about-me-stats">
        <div className="stat">
                  <FaCode className="stat-icon" />
            <h2 className="accent">4+</h2>
            <h3>Years Of Experience</h3>
            <p>Building responsive websites and digital experiences.</p>
        </div>
        <div className="stat">
                  <GiGraduateCap className="stat-icon" />
                  <h2 className="accent">2023</h2>
        <h3>Associate Degree</h3>
        <p>Web Design & Development graduate.</p>
        </div>
        <div className="stat">
                  <HiOutlineComputerDesktop className="stat-icon" />
            <h2 className="accent">Production</h2>
            <h3>Real-World Projects</h3>
                  <p>Developing and maintaining websites for automotive dealerships.</p>
        </div>
        <div className="stat">
                  <GoPeople className="stat-icon"  />
            <h2 className="accent">Collaboration</h2>
            <h3>Client & Team Communication</h3>
            <p>Working with teams and clients to coordinate requests, solve problems, and deliver website improvements.</p>
        </div>
    </div>
      </>
  )
}

export default About