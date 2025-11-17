import React from "react";
import { NavLink } from "react-router";

const Blog = ({ blogData }) => {
  const { question, image, id } = blogData;
  const showOnlyDescription = blogData.answer.slice(0, 1);

  return (
    <div className="lg:max-w-7xl bg-white hover:bg-amber-100 mx-auto flex flex-col md:flex-row justify-between items-start border border-gray-200 rounded-lg p-4 md:p-6 transition-all duration-300">
      {/* Mobile: Image on top, Desktop: Image on left */}
      <div className="w-full md:w-auto flex justify-center md:block mb-4 md:mb-0">
        <img
          className="w-full lg:max-h-[200px] max-w-[200px] md:max-w-none rounded-xl md:rounded-lg"
          src={image}
          alt={question}
        />
      </div>

      {/* Mobile: Content below image, Desktop: Content on right */}
      <div className="w-full md:max-w-2xl px-2 md:px-10 gap-3 md:gap-5 flex flex-col items-start">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 text-center md:text-left w-full">
          {question}
        </h2>
        <p className="text-gray-600 text-base md:text-lg text-center md:text-left">
          {showOnlyDescription}
        </p>
        <button className="w-full md:w-auto px-6 md:px-8 py-3 md:py-4 bg-green-700 hover:bg-green-800 rounded text-white text-base md:text-lg transition-colors duration-200 mx-auto md:mx-0">
          <NavLink to={`/blog/${id}`}>Read More...</NavLink>
        </button>
      </div>
    </div>
  );
};

export default Blog;
