import React from 'react';
import errorImage from "../../assets/404-image.jpg"
import { NavLink } from 'react-router';

const Error = () => {
    return (
        <div className='bg-gray-200 max-w-screen min-h-screen mx-auto flex flex-col gap-4 justify-center items-center text-center'>
          <div className='bg-white shadow-sm rounded-4xl my-8'>
            <img className='max-w-2xl bg-white rounded-4xl  max-h-4xl' src={errorImage} alt="" />
          </div>
          <h2 className='text-4xl font-bold text-red-900'>404-Page Not Found</h2>
          <small className='text-lg'>Oops! The page you're looking for dosen't exist</small>
          <button className='bg-green-800 rounded-lg px-8 py-4 text-lg text-white'>
            <NavLink to={"/"}>Go back home</NavLink>
          </button>

        </div>
    );
};

export default Error;