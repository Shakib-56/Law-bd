import React from 'react';
import banner from "../../assets/banner-img-1.png"

const Banner = () => {
    return (
        <div className='max-w-screen px-20'>
          <div className='mx-w-7xl mx-auto h-[100vh] bg-no-repeat' style={{backgroundImage:`url(${banner})`}}>
            
            </div>  
        </div>
    );
};

export default Banner;