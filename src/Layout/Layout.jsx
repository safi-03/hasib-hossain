import { Outlet } from "react-router";
import './layout.css'
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";
// import Nav from "../Components/Nav/Nav";




export default function Layout() {
  return (
    <div className="main-layout">
      <div>
        <Navbar></Navbar>
          {/* <Nav></Nav> */}
      </div>
      <div className="height-calculation">
        <Outlet></Outlet>
      </div>
      <div>
        <Footer></Footer>
      </div>      
    </div>
  )
}
