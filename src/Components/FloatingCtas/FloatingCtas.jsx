
import "./FloatingCtas.css"
import { FaGithub } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { IoIosMail } from "react-icons/io";
import { BiSolidFilePdf } from "react-icons/bi";
import resumePdf from "../../assets/WebDeveloperResumeCurrent.pdf"

const FloatingCtas = () => {
  return (
    <div className="sticky-btns">
      <a href="https://github.com/BertaRyan" target="_blank" alt="Git Hub" title="Ryan's Git-Hub"><FaGithub className="side-cta" /></a>
      <a href="https://www.linkedin.com/in/ryan-berta-a7b747218/" target="_blank" alt="Ryan's Linked In" title="Ryan's Linked-in"><CiLinkedin className="side-cta" /></a>
      <a href="mailto:ryanberta1234@gmail.com" alt="Send Ryan an E-mail" target="_blank" title="Send Ryan an E-mail"><IoIosMail className="side-cta" /></a>
      <a href={resumePdf} id="resume" alt="Download Ryan's Resume" title="Download Ryan's Resume" download="WebDeveloperResumeCurrent.pdf"><BiSolidFilePdf className="side-cta"  /></a>
    </div>
  )
}

export default FloatingCtas