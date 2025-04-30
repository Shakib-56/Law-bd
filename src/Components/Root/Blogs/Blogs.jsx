import React from 'react';
import { useLoaderData } from 'react-router';
import Blog from './Blog';

const Blogs = () => {
    const blogsData=useLoaderData();
    return (
        <div className='bg-gray-200'>
            <div className='max-w-7xl px-20 mx-auto  mb-4 py-2'><img className='rounded-2xl' src="/blog-banner.png" alt="" /></div>

            <div className=' max-w-screen bg-gray-200  mx-auto py-10 grid grid-cols-1 gap-2'>
                {blogsData.length>0?(<>
                    {
                        blogsData.map((blogData,index)=><Blog index={index}  blogData={blogData}></Blog>)
                    }
                
                </>):(<div className='text-center '>
                <span className="loading loading-bars loading-xs"></span>
                <span className="loading loading-bars loading-sm"></span>
                <span className="loading loading-bars loading-md"></span>
                <span className="loading loading-bars loading-lg"></span>
                <span className="loading loading-bars loading-xl"></span>
                </div>)}
            
            
        </div>
        </div>
        
    );
};

export default Blogs;