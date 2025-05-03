import React from 'react';
import { Outlet, useLocation, useNavigation } from 'react-router'; // Fixed import
import Footer from './Footer/Footer';
import Navbar from './Navbar/Navbar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Don't forget this import
import Loader from '../Loader/Loader';

const Root = () => {
    const navigation = useNavigation();
    const isLoading = navigation.state === "loading";
    const location = useLocation();
    const isErrorPage = location.pathname === '/404'||location.pathname==="/error";
    return (
        <div className="min-h-screen flex flex-col">
                {!isErrorPage && <Navbar />}

            
            <main className="flex-grow">
                {isLoading ? (
                    <div className='max-w-7xl mx-auto text-center p-6'>
                        <Loader />
                    </div>
                ) : (
                    <Outlet />
                )}
            </main>

            {/* Conditionally render footer */}
            {!isErrorPage && <Footer />}

            <ToastContainer 
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
        </div>
    );
};

export default Root;