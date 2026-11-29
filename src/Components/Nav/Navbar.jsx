import {useState, useEffect} from "react"
import { navLinks } from "../../assets/navLinks"
import {Sling as Hamburger} from 'hamburger-react'
import "./Navbar.css"

const Navbar = () => {
    const [isOpen, setOpen] = useState(false)
    

  return (
    <header>
        <nav>
              <div className="logo">Ryan <span className="accent-color">Berta</span></div>
            
                  <ul className="nav-links">
                    {navLinks.map((link) => {
                        return <li className="nav-link" key={link.id}><a href={link.path}>{link.name}</a></li>
                    })}
                </ul>
              <Hamburger color="white" className="mobile-nav" style={{zIndex: "99"}} toggled={isOpen} toggle={setOpen} />
               <div className={isOpen ? "mobile-nav-container open" : "mobile-nav-container"}>
                <ul className="mobile-nav-list">
                  {
                      navLinks.map((link) => {
                        return <li className={isOpen ? `mobile-nav-link mobile-nav-open` : `mobile-nav-link`} onClick={() => setOpen(false)} key={link.id}><a href={link.path}>{link.name}</a></li>
                      })
                  }
                  </ul>
                </div>
        </nav>
    </header>
  )
}

export default Navbar