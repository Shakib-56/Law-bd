import React, { useState } from 'react';
import Lawyer from './Lawyer';
import { Link } from 'react-router';

const Lawyers = ({Lawyers,handleBookings}) => {
    const [clicked,setClicked]=useState(false)
     const topSixLawyers=Lawyers.slice(0,6);
     const handleToggle=()=>{
        setClicked(!clicked);
     }

    console.log(Lawyers);
    return (
        <div className='my-4'>
            <div className='max-w-7xl px-20 mx-auto text-center my-10'>
                <h1 className='text-3xl font-bold my-4'>Our Best Lawyers</h1>
                <p>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
            </div>
            <div className='max-w-7xl mx-auto px-20  grid grid-cols-2 gap-6'>
            {
                clicked?(Lawyers.map((lawyer,index)=><Lawyer handleBookings={handleBookings} lawyer={lawyer} key={index}></Lawyer>)):
            (topSixLawyers.map((lawyer,index)=><Lawyer handleBookings={handleBookings} lawyer={lawyer} key={index}></Lawyer>))
            }
            </div>
            <div className='max-w-7xl mx-auto text-center px-20 my-4'>
                <button onClick={handleToggle} className='bg-green-700 rounded-3xl  px-8 py-4 text-white'><Link>Show All Lawyer</Link></button>
            </div>
           
        </div>
    );
};

export default Lawyers;