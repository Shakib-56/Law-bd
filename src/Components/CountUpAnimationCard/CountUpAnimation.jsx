import React from 'react';
import CountUPSingleCard from './CountUPSingleCard';
import doctorImage from '../../assets/success-doctor.png';
import riviewImage from '../../assets/success-review.png';
import lawImage from '../../assets/success-patients.png';
import staffImage from '../../assets/success-staffs.png';

const countData = [
  { image: doctorImage, end: 199, label: 'Total Lawyer' },
  { image: riviewImage, end: 467, label: 'Total Reviews' },
  { image: lawImage, end: 1900, label: 'Cases Initiated' },
  { image: staffImage, end: 300, label: 'Total Staffs' },
];

const CountUpAnimation = () => {
  return (
    <>
    <div className='my-15 max-w-7xl px-20 mx-auto'>
    <div className='text-center'>
        <h2 className='text-3xl font-bold py-2'>We Provide Best Law Services</h2>
        <p>Our platform connects you with verified, experienced Lawyers across various specialities — all at your convenience. </p>
    </div>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-4 px-10 py-6 my-5">
      {countData.map((item, index) => (
        <CountUPSingleCard
          key={index}
          image={item.image}
          end={item.end}
          label={item.label}
        />
      ))}
    </div>
    </div>
    
    </>
  );
   
};

export default CountUpAnimation;
