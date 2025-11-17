import React from "react";
import { Link } from "react-router";
import { TbSquareRoundedLetterR } from "react-icons/tb";

const Lawyer = ({ lawyer, handleBookings }) => {
  const {
    id,
    name,
    image,
    experience,
    speciality,
    license_number,
    availability,
  } = lawyer;

  return (
    <div className="flex justify-between border-2 border-green-500 shadow-sm p-3 rounded-lg items-center gap-4">
      <div className="p-1 bg-green-100 rounded-2xl">
        <img
          className="max-w-45 rounded-lg h-40 object-cover w-full"
          src={image}
          alt={`${name} - ${speciality}`}
        />
      </div>
      <div className="flex-1 max-w-80 space-y-2">
        <div className="flex justify-between gap-1">
          <small className="bg-green-100 px-3 py-2 text-green-400 rounded-3xl text-xs">
            {availability && availability.length > 0
              ? "available"
              : "not available"}
          </small>
          <p className="text-blue-600 rounded-3xl bg-sky-100 px-4 py-2 text-xs">
            {experience}+ experience
          </p>
        </div>
        <div className="flex gap-2 flex-col">
          <h3 className="text-xl font-bold">{name}</h3>
          <p className="text-gray-600">{speciality}</p>
          <p className="flex items-center text-sm text-gray-500">
            <TbSquareRoundedLetterR size={16} className="mr-1" />
            License No: BD{license_number}
          </p>
        </div>
        <button className="bg-gray-100 w-full text-center hover:bg-green-700 hover:text-white rounded-3xl py-2 text-lg font-semibold transition-colors duration-200">
          <Link to={`/lawyer/${id}`}>View Details</Link>
        </button>
      </div>
    </div>
  );
};

export default Lawyer;
