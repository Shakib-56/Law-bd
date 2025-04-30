import React from 'react';
import { Outlet } from 'react-router';
import Footer from './Footer/Footer';
import Navbar from './Navbar/Navbar';
import { ToastContainer } from 'react-toastify';


const Root = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            
            <Footer></Footer>
            <ToastContainer position='top-right'></ToastContainer>

        </div>
    );
};

export default Root;