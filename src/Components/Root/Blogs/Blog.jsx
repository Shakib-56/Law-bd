import React from 'react';
import { NavLink } from 'react-router';

const Blog = ({blogData}) => {
    const {question,image,id}=blogData;
    const showOnlyDescription=blogData.answer.slice(0,1);
    
    return (
        <div className=' max-w-7xl gap-2 bg-white hover:bg-amber-100  mx-auto  flex justify-between items-start border-1 border-gray-200 rounded-lg p-4'>
            <div className='rounded'>
                <img className=' rounded-xl max-w-[300px]' src={image} alt="" />
            </div>
        <div className='max-w-2xl px-10 gap-5 flex flex-col items-start'>
            <h2 className='text-2xl font-bold min-w-xl  '>{question}</h2>
            <small className='text-lg'>{showOnlyDescription}</small>
            <button className='px-8  py-4 bg-green-700 rounded text-white'><NavLink to={`/blog/${id}`}>Read More...</NavLink></button>

        </div>

        </div>
    );
};

export default Blog;