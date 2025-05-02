import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Footer from './Footer/Footer';
import Navbar from './Navbar/Navbar';
import { ToastContainer } from 'react-toastify';
import Loader from '../Loader/Loader';


const Root = () => {
    const navigation=useNavigation()
    const isLoading=navigation.state === "loading";
    return (
        <div >
            <Navbar></Navbar>

            {isLoading &&( <div className='max-w-7xl  mx-auto text-center p-6'>
               <Loader></Loader>
            </div>)}
            <Outlet></Outlet>
            
            <Footer></Footer>
            <ToastContainer position='top-right'></ToastContainer>

        </div>
    );
};

export default Root;