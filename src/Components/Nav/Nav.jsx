import './nav.css'
import { NavLink } from "react-router";
import { IoMenu, IoClose } from "react-icons/io5";
export default function Nav() {
    return (
        <div>
            <div>
                {/* nav logo */}
                <div>
                    <h1><div className="nav-logo"> <NavLink to='/'>Hasibul Hossen Shanto</NavLink></div></h1>
                </div>
                {/* nav link */}
                <div>
                    <ul className="big-screen">
                        <NavLink className={({ isActive }) => isActive ? "active" : "nav-link"} to='/'>Home</NavLink>
                        <NavLink className={({ isActive }) => isActive ? "active" : "nav-link"} to='/results'>Results</NavLink>
                        <NavLink className={({ isActive }) => isActive ? "active" : "nav-link"} to='/audits'>Audits</NavLink>
                        <NavLink className={({ isActive }) => isActive ? "active" : "nav-link"} to='/services'>Services</NavLink>
                        <NavLink className={({ isActive }) => isActive ? "active" : "nav-link"} to='/process'>Process</NavLink>
                    </ul>
                </div>
                {/* mobile icon */}
                <div className="mobile-icon">
                        <IoMenu />
                        <IoClose />
                </div>
            </div>
            {/*Mobile*/}
            <div>
                {/* nav logo */}
                <div>
                    <h1><div className="nav-logo"> <NavLink to='/'>Hasibul Hossen Shanto</NavLink></div></h1>
                </div>
                {/* nav link */}
                <div></div>
                {/* mobile icon */}
                <div></div>
            </div>
        </div>
    )
}
