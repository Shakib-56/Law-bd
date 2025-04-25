import React from 'react';
import logo from "../../../assets/logo.png"
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className='max-w-screen border-b-1 border-gray-100 px-20'>
<div className="navbar">
  <div className="navbar-start">
    <div>
        <img src={logo} alt="" />
    </div>
    <strong className='text-2xl text-gray-700'>Law.BD</strong>
    
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      <li><NavLink>Home</NavLink></li>
      <li>
        
      </li>
      <li><NavLink>My-Bookings</NavLink></li>
      <li><NavLink>Blogs</NavLink></li>
      <li><NavLink>Contact Us</NavLink></li>
    </ul>
  </div>
  <div className="navbar-end">
    <a className="px-8 py-3 text-lg text-white rounded-3xl  bg-green-600">Contact Now</a>
  </div>
</div>
        </div>
    );
};

export default Navbar;