import React from 'react';
import banner from "../../assets/banner-img-1.png"

const Banner = () => {
    return (
        <div className='max-w-screen mt-1  mb-20  px-20'>
          <div className='mx-w-7xl  flex flex-col bg-cover  bg-center justify-center items-center rounded-2xl  min-h-[80vh]  bg-gray-500 bg-blend-overlay  mx-auto bg-no-repeat' style={{backgroundImage:`url(${banner})`}}>
                    <div className='max-w-3/5 px-10'>
                    <h1 className='text-4xl text-center text-white '>It avoids subjective claims or exaggeration that might raise red <br /> flags legally</h1>
                    <p className='text-gray-300 text-center mt-5'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
                    </div>
                
            </div>  
        </div>
    );
};

export default Banner;