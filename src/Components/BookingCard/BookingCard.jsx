import React, { useContext } from 'react';
import { TbSquareRoundedLetterR } from 'react-icons/tb';
import { Link } from 'react-router';
import MyBookingsContext from '../../Context/MyBookingContext';
import 'react-toastify/dist/ReactToastify.css';

const BookingCard = ({lawyer}) => {
    const {handleRemove,appointmentsCancelNotify}=useContext(MyBookingsContext)
    const {image,id,name,speciality,fee}=lawyer;
    
    return (
           <div className='border-green-500 items-center justify-center border-1 m-10 shadow-sm p-3 rounded-lg  '>
                                <div className='flex max-w-7xl gap-6  p-4 justify-between items-center border-b-1 border-green-500 border-dashed'>
                                        <div className='flex items-center gap-4'>
                                            <div className='p-1  bg-green-100 rounded-2xl'>
                                                <img className='max-w-45 rounded-lg h-25 object-cover' src={image} alt="" />
                                            </div>
                                           <div className='flex flex-col  gap-4'>
                                           <div>
                                           <h3 className='text-lg font-bold'>{name}</h3>
                                           </div>
                                           <div>{speciality} Expart</div>
                                          
                                            </div>
                                        </div>
                                    
                                   <div className=' space-y-2'>
                                      <p>Appointment Fee :  {fee} Taka</p>
                                    
                                   </div>
                            </div>
                    <div className="text-center py-4">
                    <button onClick={()=>{
                        handleRemove(id);
                        appointmentsCancelNotify();
                    }} className="px-80 text-xl font-semibold  py-2 text-red-700 border-2 border-red-700 hover:bg-red-700 hover:text-white rounded-3xl"><Link >Cancel Appointment</Link></button>
                </div>                
                       
        </div>)};

export default BookingCard;