import React, { useState } from 'react'
import './Home.css'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'
export const Home = () => {
  const [menu,setMenu]=useState("home");
  const [navOpen, setNavOpen] = useState(false);
  const toggleNav = () => setNavOpen(o => !o);
  return (
   <>
    <div className="navbar">
          <img src={assets.logo} alt="" className="logo" id='logo'/>
     <ul className={`navbar-menu ${navOpen ? 'open' : ''}`} id='navv'>
         <Link onClick={()=>{setMenu("home"); setNavOpen(false);}} className={menu==="home"?"active":""}>home</Link>
         <a href="#ExploreMenu" onClick={()=>{setMenu("menu"); setNavOpen(false);}} className={menu==="menu"?"active":""}>menu</a>
         <a href="#app-downloadd" onClick={()=>{setMenu("mobile-app"); setNavOpen(false);}} className={menu==="mobile-app"?"active":""}>mobile-app</a>
         <a href="#footer" onClick={()=>{setMenu("contact-us"); setNavOpen(false);}} className={menu==="contact-us"?"active":""}>contact-us</a>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <a href=""></a>
           <div className="icon">
           <img src={assets.basket_icon}  alt="" />
           <div className="dot"></div>
           </div>
      </div>
      <button type='button' className=' btn btn-outline-secondary' style={{color:'black',borderRadius:"20px"}}>sign-in</button>
      <button className="nav-toggle" onClick={toggleNav} aria-label="Toggle menu">☰</button>

      {/* left-aligned mobile dropdown (text only) */}
      {navOpen && (
        <div className="mobile-menu mobile-menu-left">
          <ul>
            <li><Link onClick={()=>{setMenu("home"); setNavOpen(false);}} className={menu==="home"?"active":""}>home</Link></li>
            <li><a href="#cart" onClick={()=>{setNavOpen(false);}}>cart</a></li>
            <li><button type='button' className=' btn btn-outline-secondary mobile-signin' onClick={()=>setNavOpen(false)} style={{color:'black',borderRadius:"20px"}}>sign-in</button></li>
          </ul>
        </div>
      )}
      </div>
    </>
  )
}
