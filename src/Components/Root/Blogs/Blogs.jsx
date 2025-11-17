import React from "react";
import { useLoaderData } from "react-router";
import Blog from "./Blog";
import Loader from "../../Loader/Loader";

const Blogs = () => {
  const blogsData = useLoaderData();
  return (
    <div className="bg-gray-200">
      <div className="">
        <div className="max-w-7xl  px-4 sm:px-6 lg:px-20 mx-auto">
          <img
            className="rounded-2xl w-full max-w-5xl mx-auto shadow-lg"
            src="/blog-banner.png"
            alt="Blog banner"
          />
        </div>
      </div>

      <div className=" max-w-screen bg-gray-200  mx-auto py-10 grid grid-cols-1 gap-2">
        {blogsData.length > 0 ? (
          <>
            {blogsData.map((blogData, index) => (
              <Blog index={index} blogData={blogData}></Blog>
            ))}
          </>
        ) : (
          <div className="text-center ">
            <Loader></Loader>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blogs;
