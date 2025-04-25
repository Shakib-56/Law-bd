import React from 'react';
import { Link } from 'react-router';

const Lawyer = ({lawyer}) => {
    const {name,image,experience,speciality,license_number}=lawyer;
    return (
        <div className='flex justify-between shadow-sm p-4 rounded-lg items-start gap-4 '>
            <div className='p-4 bg-gray-200'>
                <img className='max-w-40 rounded-lg h-40 bg-cover' src={image} alt="" />
            </div>
            <div className='flex-1  space-y-4'>
                <div className='flex justify-between gap-2'>
                    <small className='bg-green-100 px-5 py-3 text-green-400  rounded-3xl'>{lawyer.availability.length>0?"avilable":"not avilable"}</small>
                    <p className='text-blue-600 rounded-3xl bg-sky-100 px-8 py-2'>{experience}+ experience</p>
                </div>
                 <div className='flex gap-2 flex-col'>
                    <h3>{name}</h3>
                    <p>{speciality}</p>
                    <p>{license_number}</p>
                </div>
                <button className='bg-gray-100 px-8 rounded-3xl py-4 text-lg font-semibold'>
                    <Link>View Details</Link>
                </button>
            </div>

        </div>
    );
};

export default Lawyer;