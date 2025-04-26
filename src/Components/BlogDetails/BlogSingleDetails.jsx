import React from 'react';
import BlogDetails from './BlogDetails';

const BlogSingleDetails = ({BlogSingleDetails}) => {

    const {image,question,answer}=BlogSingleDetails;
    const description=answer.join(" ");
    console.log(description)
    
    return (
        <div>
            <div className=' max-w-7xl mx-auto flex flex-col gap-2 p-10 bg-white shadow-sm'>
            <div className='max-w-7xl px-20 mx-auto'><img className='min-w-full max-h-80 mx-auto' src={image} alt="" /></div>
            <div>
                <div className='max-w-4xl px-20 mx-auto'>
                    <h4 className='max-w-full px-20'>
                   
                    {description.slice(0,350)}
                    </h4>
                </div>
            </div>
            
        </div>
        </div>
        
    );
};

export default BlogSingleDetails;