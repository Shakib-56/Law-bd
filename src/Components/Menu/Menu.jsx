import React from 'react';
import { NavLink } from 'react-router';


const Menu = () => {
    return (
        <div>
     <ul className="flex justify-evenly space-x-4">
      <li><NavLink>Home</NavLink></li>
      <li><NavLink>My-Bookings</NavLink></li>
      <li><NavLink>Blogs</NavLink></li>
      <li><NavLink>Contact Us</NavLink></li>
    </ul>
    </div>
    );
};

export default Menu;