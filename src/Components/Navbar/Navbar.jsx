import { NavLink } from "react-router";
import './navmobile.css'
import './navbar.css'
import { IoMenu, IoClose } from "react-icons/io5";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false)
  
  return (
    <>
      <div className="container">
        <div className="navbar">
          <div className="nav-logo"> <NavLink to='/'>Hasibul Hossen Shanto</NavLink></div>
          <div className="">
            <ul className="big-screen">
              <NavLink className={({ isActive }) => isActive ? "active" : "nav-link"} to='/'>Home </NavLink>
              <NavLink className={({ isActive }) => isActive ? "active" : "nav-link"} to='/results'>Results</NavLink>
              <NavLink className={({ isActive }) => isActive ? "active" : "nav-link"} to='/audits'>Audits</NavLink>
              <NavLink className={({ isActive }) => isActive ? "active" : "nav-link"} to='/services'>Services</NavLink>
              <NavLink className={({ isActive }) => isActive ? "active" : "nav-link"} to='/process'>Process</NavLink>
            </ul>
          </div>
          <div className="mobile-icon">
            <IoMenu />
            <IoClose />
          </div>
        </div>
      </div>
      {/* mobile responsive */}
      <div className="mobile-res mobile-position">
        <div className="mobile-nav">
          <div className="mobile-logo"> <NavLink to='/'>Hasibul Hossen Shanto</NavLink> </div>
          <div onClick={()=> setOpen(!open)}  className="mobile-icon">
            {open === true ? <IoClose /> : <IoMenu />}   
          </div>
        </div>
        <div className={`mobile-link mobile-nav-function ${open ?  "visibility" :  "hide-visibility" } `}>
            <ul className="mobile-nav-link">
              <NavLink className={({ isActive }) => isActive ? "active" : "nav-link"} to='/'>Home </NavLink>
              <NavLink className={({ isActive }) => isActive ? "active" : "nav-link"} to='/results'>Results</NavLink>
              <NavLink className={({ isActive }) => isActive ? "active" : "nav-link"} to='/audits'>Audits</NavLink>
              <NavLink className={({ isActive }) => isActive ? "active" : "nav-link"} to='/services'>Services</NavLink>
              <NavLink className={({ isActive }) => isActive ? "active" : "nav-link"} to='/process'>Process</NavLink>
            </ul>
          </div>
      </div>  
    </>
  )
}
