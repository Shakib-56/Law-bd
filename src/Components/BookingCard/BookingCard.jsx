import React, { useContext } from "react";
import { TbSquareRoundedLetterR } from "react-icons/tb";
import MyBookingsContext from "../../Context/MyBookingContext";
import "react-toastify/dist/ReactToastify.css";

const BookingCard = ({ lawyer }) => {
  const { handleRemove, appointmentsCancelNotify } =
    useContext(MyBookingsContext);
  const {
    image,
    id,
    name,
    speciality,
    fee,
    experience,
    license_number,
    availability,
  } = lawyer;

  const handleCancel = () => {
    handleRemove(id);
    appointmentsCancelNotify();
  };

  return (
    <div className="border-2 border-green-500 shadow-sm rounded-lg w-full max-w-2xl mx-auto mb-6 bg-white">
      {/* Main Content */}
      <div className="flex flex-col md:flex-row p-4 gap-4">
        {/* Left Section - Image */}
        <div className="flex justify-center md:justify-start">
          <div className="p-2 bg-green-100 rounded-2xl">
            <img
              className="w-32 h-32 md:w-36 md:h-36 rounded-lg object-cover"
              src={image}
              alt={`${name} - ${speciality}`}
            />
          </div>
        </div>

        {/* Right Section - Details */}
        <div className="flex-1 space-y-3">
          {/* Experience Badge */}
          <div className="flex justify-center md:justify-start">
            <p className="text-blue-600 rounded-3xl bg-sky-100 px-4 py-2 text-sm font-medium w-fit">
              {experience} years+ experience
            </p>
          </div>

          {/* Name */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-gray-800">{name}</h3>
          </div>

          {/* Speciality */}
          <div className="text-center md:text-left">
            <p className="text-gray-600 text-lg">{speciality}</p>
          </div>

          {/* License */}
          <div className="flex justify-center md:justify-start items-center">
            <p className="flex items-center text-gray-700 text-sm">
              <TbSquareRoundedLetterR size={16} className="mr-1" />
              License No: BD{license_number}
            </p>
          </div>

          {/* Availability
          <div className="flex flex-col items-center md:items-start gap-2">
            <strong className="text-gray-800">Availability:</strong>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              {availability?.map((day, index) => (
                <span
                  key={index}
                  className="text-amber-600 border border-amber-500 px-3 py-1 bg-amber-50 rounded-2xl text-xs"
                >
                  {day}
                </span>
              ))}
            </div>
          </div> */}

          {/* Consultation Fee */}
          <div className="text-center md:text-left">
            <p className="text-gray-800">
              <strong className="text-lg font-medium">
                Consultation Fee:{" "}
              </strong>
              <span className="text-green-700 font-semibold">
                Tk: {fee?.toLocaleString()}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Cancel Button */}
      <div className="text-center py-4 border-t border-gray-200 mx-4">
        <button
          onClick={handleCancel}
          className="w-full max-w-xs py-3 text-lg font-semibold text-red-700 border-2 border-red-700 hover:bg-red-700 hover:text-white rounded-3xl transition-colors duration-200"
        >
          Cancel Appointment
        </button>
      </div>
    </div>
  );
};

export default BookingCard;
