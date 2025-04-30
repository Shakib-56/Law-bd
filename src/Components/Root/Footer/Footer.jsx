import React from 'react';
import Menu from '../../Menu/Menu';
import { Link, NavLink } from 'react-router';
import footerLogo from "../../../assets/logo-footer.png"
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { TiSocialTwitter } from "react-icons/ti";
import { SlSocialLinkedin } from "react-icons/sl";

const Footer = () => {
    return (
        <div>
            <footer className="footer footer-horizontal footer-center stciky bottom-0 left-0 max-w-screen max-h-2xl bg-black text-base-content rounded p-10">
              <div className='flex'>
              <div>
                <img src={footerLogo} alt="" />
              </div>
              <strong className='text-2xl text-white'>Law.BD</strong>
              </div>
              
           
  <nav className="max-w-screen grid grid-flow-col gap-4 border-b-1 border-dashed  ">
  <ul className="menu menu-horizontal text-white px-1">
      <li><NavLink to={"/"} className={({isActive})=>isActive ? " text-white underline decoration-2 ":" text-white"}>Home</NavLink></li>
      <li><NavLink to={'/my-bookings'} className={({isActive})=>isActive ? "text-white underline decoration-2":" text-white"}>My-Bookings</NavLink></li>
      <li><NavLink to={"/blogs"} className={({isActive})=>isActive ? "text-white underline decoration-2 ":" text-white"}>Blogs</NavLink></li>
      <li><NavLink to={"/contact-us"} className={({isActive})=>isActive ? "text-white underline decoration-2 ":" text-white"}>Contact Us</NavLink></li>
    </ul>
  </nav>
  <nav >
    <div className="grid grid-flow-col gap-4">
      <Link to={"https://www.facebook.com/sakib.hossen.9081323/"}>
      <FaFacebook size={25} className='text-blue-600'/>
      </Link>
      <Link to={"https://www.instagram.com/sakibhossen5/"}>
      <FaInstagram  size={25} className='text-amber-800'/>
      </Link>
      <Link to={"https://x.com/ShakibHoss83030"}>
      <TiSocialTwitter size={25} className='text-blue-600' />

      </Link>
      <Link to={"https://www.linkedin.com/in/shakib-hossen-59773a339/"}>
      <SlSocialLinkedin  size={25} className='text-blue-400'/>
      </Link>
    </div>
  </nav>
  
</footer>
        </div>
    );
};

export default Footer;