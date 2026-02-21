import { NavLink } from 'react-router-dom'
import './navbarst.css'

function Navbar() {
  return (
    <>
      <header>
        <nav>
          <h2>My Website</h2>
          <ul>
            <li>
              <NavLink to="/" end>Home</NavLink>
            </li>
            <li>
              <NavLink to="/about">About</NavLink>
            </li>
            <li>
              <NavLink to="/services">Services</NavLink>
            </li>
            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
            <li>
              <NavLink to="/todo">Todo App</NavLink>
            </li>
          </ul>
        </nav>
      </header>
    </>
  )
}

export default Navbar