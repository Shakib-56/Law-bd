import React, { useContext, useEffect } from 'react';
import { useLocation } from 'react-router';
import MyBookingsContext from '../../../Context/MyBookingContext';
import BookingCard from '../../BookingCard/BookingCard';
import Lawyer from '../../Lawyers/Lawyer';

const MyBooking = () => {
const {bookingLawyerData,addBooking}=useContext(MyBookingsContext)

    const location=useLocation();
    const {lawyerData}=location.state || {};
    useEffect(()=>{
       
    if (lawyerData) {
      addBooking(lawyerData);
    }
  },[lawyerData]);
  console.log(bookingLawyerData)
    return (
        <div className='px-20 mx-auto'>
            {bookingLawyerData.map((lawyer,index)=><BookingCard key={index} lawyer={lawyer}></BookingCard>
)}
        </div>
    );
};

export default MyBooking;