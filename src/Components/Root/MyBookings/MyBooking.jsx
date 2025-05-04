import React, { useContext, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import MyBookingsContext from '../../../Context/MyBookingContext';
import BookingCard from '../../BookingCard/BookingCard';
import CustomizeBarChart from '../../BarChart/CustomizeBarChart';

const MyBooking = () => {
const {bookingLawyerData,addBooking,appointmentsCancelNotify}=useContext(MyBookingsContext)

    const location=useLocation();
    const {lawyerData}=location.state || {};
//     useEffect(()=>{
       
//     if (lawyerData) {
//       addBooking(lawyerData);

//     }
//   },[]);
    return (
        <div className='px-20 mx-auto'>
            <div className='flex justify-center tems-center'>
                <CustomizeBarChart bookingLawyerData={bookingLawyerData}></CustomizeBarChart>
            </div>
            <div className='text-center mx-auto px-20 max-w-7xl py-10 space-x-2'>
                <h2 className='text-3xl font-bold'>My Today Appointments</h2>
                <p className='text-gray-700'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.</p>
            </div>
            <div>
                {bookingLawyerData.length>0? (<div>
                    {bookingLawyerData.map((lawyer,index)=><BookingCard  addBooking={addBooking} key={index} lawyer={lawyer} appointmentsCancelNotify={appointmentsCancelNotify}></BookingCard>)}
                </div>):(<div className='max-w-7xl px-20 mx-auto text-center'>
                    <div>
                    <span className="loading loading-bars loading-xs"></span>
                    <span className="loading loading-bars loading-sm"></span>
                    <span className="loading loading-bars loading-md"></span>
                    <span className="loading loading-bars loading-lg"></span>
                    <span className="loading loading-bars loading-xl"></span> 
                    </div>
                    <div className='max-w-7xl bg-gray-200 px-20 py-10 space-y-5 my-6 rounded-2xl '>
                        <h2 className='text-2xl font-bold'>No Booking Found .Please make a booking!</h2>
                        <button className='px-20 py-3 text-lg text-white rounded-lg bg-green-700'><Link to={"/"}>Go Back Home</Link></button>
                    </div>

                </div>)}
            </div>
            
        </div>
    );
};

export default MyBooking;