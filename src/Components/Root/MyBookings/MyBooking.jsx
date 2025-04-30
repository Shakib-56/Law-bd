import React, { useContext, useEffect } from 'react';
import { useLocation } from 'react-router';
import MyBookingsContext from '../../../Context/MyBookingContext';
import BookingCard from '../../BookingCard/BookingCard';
import CustomizeBarChart from '../../BarChart/CustomizeBarChart';

const MyBooking = () => {
const {bookingLawyerData,addBooking,appointmentsCancelNotify}=useContext(MyBookingsContext)

    const location=useLocation();
    const {lawyerData}=location.state || {};
    useEffect(()=>{
       
    if (lawyerData) {
      addBooking(lawyerData);

    }
  },[lawyerData]);
    return (
        <div className='px-20 mx-auto'>
            <div className='flex justify-center tems-center'>
                <CustomizeBarChart bookingLawyerData={bookingLawyerData}></CustomizeBarChart>
            </div>
            <div className='text-center max-w-7xl py-10 space-x-2'>
                <h2 className='text-3xl font-bold'>My Today Appointments</h2>
                <p className='text-gray-700'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.</p>
            </div>
            <div>
                {bookingLawyerData.length>0? (<div>
                    {bookingLawyerData.map((lawyer,index)=><BookingCard key={index} lawyer={lawyer} appointmentsCancelNotify={appointmentsCancelNotify}></BookingCard>)}
                </div>):(<div className='max-w-7xl px-20 mx-auto text-center'>
                    <div>
                    <span className="loading loading-bars loading-xs"></span>
                    <span className="loading loading-bars loading-sm"></span>
                    <span className="loading loading-bars loading-md"></span>
                    <span className="loading loading-bars loading-lg"></span>
                    <span className="loading loading-bars loading-xl"></span> 
                    </div>

                </div>)}
            </div>
            
        </div>
    );
};

export default MyBooking;