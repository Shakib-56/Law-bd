import React from 'react';
import Menu from '../../Menu/Menu';
import { NavLink } from 'react-router';
import footerLogo from "../../../assets/logo-footer.png"
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { TiSocialTwitter } from "react-icons/ti";
import { SlSocialLinkedin } from "react-icons/sl";





const Footer = () => {
    return (
        <div>
            <footer className="footer footer-horizontal footer-center bg-black text-base-content rounded p-10">
              <div className='flex'>
              <div>
                <img src={footerLogo} alt="" />
              </div>
              <strong className='text-2xl text-white'>Law.BD</strong>
              </div>
              
           
  <nav className="max-w-screen grid grid-flow-col gap-4 border-b-1 border-dashed  ">
  <ul className="menu menu-horizontal text-white px-1">
      <li><NavLink>Home</NavLink></li>
      <li>
        
      </li>
      <li><NavLink to={'/my-bookings'}>My-Bookings</NavLink></li>
      <li><NavLink to={"/blogs"}>Blogs</NavLink></li>
      <li><NavLink to={"/contact-us"}>Contact Us</NavLink></li>
    </ul>
  </nav>
  <nav >
    <div className="grid grid-flow-col gap-4">
      <a>
      <FaFacebook size={25} className='text-blue-600'/>
      </a>
      <a>
      <FaInstagram  size={25} className='text-amber-800'/>
      </a>
      <a>
      <TiSocialTwitter size={25} className='text-blue-600' />

      </a>
      <a>
      <SlSocialLinkedin  size={25} className='text-blue-400'/>
      </a>
    </div>
  </nav>
  
</footer>
        </div>
    );
};

export default Footer;