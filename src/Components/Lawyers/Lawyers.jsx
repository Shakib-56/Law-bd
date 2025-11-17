import React, { useState } from "react";
import Lawyer from "./Lawyer";
import { Link } from "react-router";
import Loader from "../Loader/Loader";

const Lawyers = ({ Lawyers, handleBookings }) => {
  const [clicked, setClicked] = useState(false);
  const topSixLawyers = Lawyers.slice(0, 6);
  const handleToggle = () => {
    setClicked(!clicked);
  };

  return (
    <div id="lawyers-section" className="my-4">
      {/* Header Section */}
      <div className="max-w-7xl px-4 sm:px-6 lg:px-20 mx-auto text-center my-6 sm:my-8 lg:my-10">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold my-3 sm:my-4">
          Our Best Lawyers
        </h1>
        <p className="text-sm sm:text-base px-2 sm:px-0">
          Our platform connects you with verified, experienced Lawyers across
          various specialties — all at your convenience. Whether it's a routine
          checkup or urgent consultation, book appointments in minutes and
          receive quality care you can trust.
        </p>
      </div>

      {/* Lawyers Grid */}
      <div>
        {Lawyers.length === 0 ? (
          <div>
            <Loader></Loader>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {clicked
              ? Lawyers.map((lawyer, index) => (
                  <Lawyer
                    handleBookings={handleBookings}
                    lawyer={lawyer}
                    key={index}
                  ></Lawyer>
                ))
              : topSixLawyers.map((lawyer, index) => (
                  <Lawyer
                    handleBookings={handleBookings}
                    lawyer={lawyer}
                    key={index}
                  ></Lawyer>
                ))}
          </div>
        )}
      </div>

      {/* Show All Button */}
      <div className="max-w-7xl mx-auto text-center py-4 sm:py-5 px-4 sm:px-6 lg:px-20 my-4">
        <button
          onClick={handleToggle}
          className="bg-green-700 rounded-3xl px-6 sm:px-8 lg:px-10 py-2 sm:py-3 text-white text-sm sm:text-base hover:bg-green-800 transition-colors duration-200 w-full sm:w-auto"
        >
          <Link className="block">
            {clicked ? "Show Less Lawyers" : "Show All Lawyers"}
          </Link>
        </button>
      </div>
    </div>
  );
};

export default Lawyers;
