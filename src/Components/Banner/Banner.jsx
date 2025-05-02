import React from 'react';
import banner from "../../assets/banner-img-1.png"

const Banner = () => {
    return (
        <div className='max-w-2xl md:max-w-screen md:mt-1  mb-20  md:px-20 font-mulish'>
          <div className='min-w-sm  md:mx-w-7xl  flex md:flex-col bg-cover  bg-center justify-center items-center md:rounded-2xl  min-h-[80vh]  bg-black-700 bg-blend-overlay  mx-auto bg-no-repeat' style={{backgroundImage:`url(${banner})`}}>
                    <div className='max-w-full md:max-w-3/5 md:px-10'>
                    <h1 className='text-2xl md:text-4xl font-bold text-center text-white '>It avoids subjective claims or exaggeration that might raise red flags legally</h1>
                    <p className='text-gray-200 text-center my-4 md:mt-5'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
                    </div>
                
            </div>  
        </div>
    );
};

export default Banner;