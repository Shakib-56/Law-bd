import React from 'react';
import { CountUp } from 'use-count-up';

const CountUPSingleCard = ({image,end,label}) => {

    return (
        <div className='max-w-7xl rounded-xl px-16 mx-auto py-6 flex flex-col items-start justify-start bg-gray-100 max-h-4xl'>
  
            <div>
                <img src={image} alt="" />
            </div>
            <div className='flex text-3xl font-bold'>
            <CountUp className="bg-red" isCounting  end={end} duration={10} ></CountUp>
            <p>+</p>
            </div>
            <div className='text-gray-600'>
                <p>{label}</p>
            </div>
            
        </div>
    );
};

export default CountUPSingleCard; 