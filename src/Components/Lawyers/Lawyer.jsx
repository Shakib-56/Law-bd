import React from 'react';
import { Link } from 'react-router';
import { TbSquareRoundedLetterR } from "react-icons/tb";


const Lawyer = ({lawyer,handleBookings}) => {
    const {id,name,image,experience,speciality,license_number}=lawyer;
    return (
        <div className='flex justify-between border-2 border-green-500 shadow-sm p-3 rounded-lg items-center gap-4 '>
            <div className='p-1 bg-green-100 rounded-2xl'>
                <img className='max-w-45 rounded-lg h-40 object-cover' src={image} alt="" />
            </div>
            <div className='flex-1 max-w-80 space-y-2'>
                <div className='flex justify-between gap-1 '>
                    <small className='bg-green-100 px-5 py-3 text-green-400  rounded-3xl'>{lawyer.availability.length>0?"avilable":"not avilable"}</small>
                    <p className='text-blue-600 rounded-3xl bg-sky-100 px-8 py-2'>{experience}+ experience</p>
                </div>
                 <div className='flex gap-2 flex-col'>
                    <h3 className='text-xl font-bold'>{name}</h3>
                    <p>{speciality}</p>
                    <p className='flex items-center'><TbSquareRoundedLetterR size={16}></TbSquareRoundedLetterR>License No: BD{license_number}</p>
                </div>
                <button className='bg-gray-100 px-25 text-center hover:bg-green-700 hover:text-white rounded-3xl py-2 text-lg font-semibold'>
                    <Link to={`/lawyer/${id}`}>View Details</Link>
                </button>
            </div>

        </div>
    );
};

export default Lawyer;