import React from 'react';
import BlogDetails from './BlogDetails';
import { useLoaderData } from 'react-router';

const BlogSingleDetails = () => {
    const blog=useLoaderData();
    console.log(blog);
    const answers=blog.answer;
    console.log(answers);
    const {question,image,id}=blog;
    return (
        <div>
<div className='max-w-7xl  flex flex-col items-center mx-auto px-20 py-10'>
            <div className='max-w-2xl border-1 border-blue-600 p-4 rounded-3xl max-h-xl'>
                <img className='max-w-full rounded-2xl max-h-full' src={image} alt="" />
            </div>
            <div className='blog-content p-4'>
                <h2 className='text-2xl font-bold'><span>{id}: </span>{question}</h2>
            </div>
            <div className='bg-gray-100 p-6 border-2 border-blue-600 rounded-lg max-w-7xl max-auto'>
                <ul className='flex flex-col space-y-1'>
                    {answers.map(answer=><li className='text-xl font-semibold'>{answer}</li>)}
                </ul>
            </div>
        </div>
        </div>
        
        
    );
};

export default BlogSingleDetails;