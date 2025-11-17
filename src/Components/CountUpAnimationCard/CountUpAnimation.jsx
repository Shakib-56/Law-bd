import React from "react";
import CountUPSingleCard from "./CountUPSingleCard";
import doctorImage from "../../assets/success-doctor.png";
import riviewImage from "../../assets/success-review.png";
import lawImage from "../../assets/success-patients.png";
import staffImage from "../../assets/success-staffs.png";

const countData = [
  { image: doctorImage, end: 199, label: "Total Lawyer" },
  { image: riviewImage, end: 467, label: "Total Reviews" },
  { image: lawImage, end: 1900, label: "Cases Initiated" },
  { image: staffImage, end: 300, label: "Total Staffs" },
];

const CountUpAnimation = () => {
  return (
    <div className="my-8 sm:my-12 lg:my-15 max-w-7xl px-4 sm:px-6 lg:px-20 mx-auto">
      {/* Header Section */}
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold py-2 sm:py-3">
          We Provide Best Law Services
        </h2>
        <p className="text-sm sm:text-base px-2 sm:px-0 text-gray-600 max-w-2xl mx-auto">
          Our platform connects you with verified, experienced Lawyers across
          various specialities — all at your convenience.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 px-2 sm:px-4 lg:px-8 py-4 sm:py-6">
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
  );
};

export default CountUpAnimation;
