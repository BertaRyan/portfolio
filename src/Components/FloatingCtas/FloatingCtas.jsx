
import "./FloatingCtas.css"
import { FaGithub } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { IoIosMail } from "react-icons/io";

const FloatingCtas = () => {
  return (
    <div className="sticky-btns">
      <a href="" alt="Git Hub" title="Ryan's Git-Hub"><FaGithub className="side-cta" /></a>
      <a href="" alt="Ryan's Linked In" title="Ryan's Linked-in"><CiLinkedin className="side-cta" /></a>
      <a href="" alt="Send Ryan an E-mail" title="Send Ryan an E-mail"><IoIosMail className="side-cta" /></a>
    </div>
  )
}

export default FloatingCtas