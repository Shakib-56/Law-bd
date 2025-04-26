import React from 'react';
import { useLoaderData } from 'react-router';
import BlogSingleDetails from './BlogSingleDetails';

const BlogDetails = () => {
    const blogsdetailDatas=useLoaderData();
    console.log(blogsdetailDatas);
    return (
        <div className='grid  grid-cols-1 gap-4'>
            {blogsdetailDatas.map((blogDetailData ,index)=><BlogSingleDetails index={index} BlogSingleDetails={blogDetailData} ></BlogSingleDetails>) };
        </div>
    );
};

export default BlogDetails;