import { NavLink } from "react-router";
import './navbar.css'

export default function Navbar() {
  return (
    <div className="container">
      <div className="navbar">
        <div className="nav-logo"> <NavLink to='/'>Hasibul Hossen Shanto</NavLink></div>
        <div className="">
          <ul>
            <NavLink className={({isActive}) => isActive ? "active" : "nav-link"} to='/'>Home</NavLink>
            <NavLink className={({isActive}) => isActive ? "active" : "nav-link"} to='/results'>Results</NavLink>
            <NavLink className={({isActive}) => isActive ? "active" : "nav-link"} to='/audits'>Audits</NavLink>
            <NavLink className={({isActive}) => isActive ? "active" : "nav-link"} to='/services'>Services</NavLink>
            <NavLink className={({isActive}) => isActive ? "active" : "nav-link"} to='/process'>Process</NavLink>
          </ul>
        </div>
      </div>
    </div>
  )
}
