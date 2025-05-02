import React from 'react';
import logo from "../../../assets/logo.png"
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className='sm:max-w-4xl md:max-w-screen border-b-1 border-gray-100 md:px-20'>
<div className="navbar">
  <div className="navbar-start">
    <NavLink to={"/home"} className="flex">
    <div>
        <img src={logo} alt="" />
    </div>
    <strong className='text-2xl text-gray-700'>Law.BD</strong>
    
    </NavLink>
  </div>
   
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal space-x-1 px-2">
      <li><NavLink to={"/home"} className={({isActive})=>isActive?"text-white bg-green-500 px-4 py-2 rounded underline decoration-3 underline-offset-4 ":"text-blue-500 px-4 py-2 hover:bg-blue-100 rounded"}>Home</NavLink></li>
      <li>
      </li>
      <li><NavLink to={"/my-bookings"} className={({isActive})=>isActive?"text-white bg-green-500 px-4 py-2 rounded  underline decoration-3 underline-offset-4":"text-blue-500 px-4 py-2 hover:bg-blue-100 rounded"}>My-Bookings</NavLink></li>
      <li><NavLink to={"/blogs"} className={({isActive})=>isActive?"text-white bg-green-500 px-4 py-2 rounded underline decoration-3 underline-offset-4":"text-blue-500 px-4 py-2 hover:bg-blue-100 rounded"}>Blogs</NavLink></li>
      <li><NavLink to={"/contact-us"} className={({isActive})=>isActive?"text-white bg-green-500 px-4 py-2 rounded underline decoration-3 underline-offset-4":"text-blue-500 px-4 py-2 hover:bg-blue-100 rounded"}>Contact Us</NavLink></li>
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