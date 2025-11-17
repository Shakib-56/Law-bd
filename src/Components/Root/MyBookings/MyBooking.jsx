import React, { useContext, useEffect } from "react";
import { Link, useLocation } from "react-router";
import MyBookingsContext from "../../../Context/MyBookingContext";
import BookingCard from "../../BookingCard/BookingCard";
import CustomizeBarChart from "../../BarChart/CustomizeBarChart";

const MyBooking = () => {
  const { bookingLawyerData, addBooking, appointmentsCancelNotify } =
    useContext(MyBookingsContext);
  const location = useLocation();
  const { lawyerData } = location.state || {};

  return (
    <div className="px-4 sm:px-6 lg:px-8 xl:px-20 mx-auto max-w-7xl">
      {/* Bar Chart Section */}
      {/* <div className="flex justify-center  max-w-sm lg:max-w-full min-h-lg items-center mb-6 sm:mb-8 lg:mb-10">
        <CustomizeBarChart bookingLawyerData={bookingLawyerData} />
      </div> */}

      <div className="bg-white rounded-lg shadow-sm p-4 mx-2 my-4 sm:mx-0">
        <div className="overflow-x-auto pb-2">
          <div className="min-w-[400px] sm:min-w-0 w-full">
            <CustomizeBarChart bookingLawyerData={bookingLawyerData} />
          </div>
        </div>
      </div>

      {/* Header Section */}
      <div className="text-center mx-auto px-2 sm:px-4 lg:px-8 py-6 sm:py-8 lg:py-10 space-y-3 sm:space-y-4">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800">
          My Today Appointments
        </h2>
        <p className="text-gray-600 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-2">
          Our platform connects you with verified, experienced Lawyers across
          various specialties — all at your convenience.
        </p>
      </div>

      {/* Booking Cards Section */}
      <div>
        {bookingLawyerData.length > 0 ? (
          <div className="space-y-4 sm:space-y-6">
            {bookingLawyerData.map((lawyer, index) => (
              <BookingCard
                addBooking={addBooking}
                key={index}
                lawyer={lawyer}
                appointmentsCancelNotify={appointmentsCancelNotify}
              />
            ))}
          </div>
        ) : (
          /* No Bookings State */
          <div className="max-w-7xl px-4 sm:px-6 lg:px-8 mx-auto text-center">
            {/* Loading Animation */}
            <div className="flex justify-center items-center space-x-2 py-4 sm:py-6">
              <span className="loading loading-bars loading-xs"></span>
              <span className="loading loading-bars loading-sm"></span>
              <span className="loading loading-bars loading-md"></span>
              <span className="loading loading-bars loading-lg"></span>
              <span className="loading loading-bars loading-xl"></span>
            </div>

            {/* No Bookings Message */}
            <div className="bg-gray-100 px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12 space-y-4 sm:space-y-6 my-4 sm:my-6 rounded-xl sm:rounded-2xl shadow-sm">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800">
                No Booking Found. Please make a booking!
              </h2>
              <button className="px-6 sm:px-8 lg:px-12 py-3 sm:py-4 text-base sm:text-lg text-white rounded-lg bg-green-700 hover:bg-green-800 transition-colors duration-200 font-medium">
                <Link to={"/"} className="inline-block w-full">
                  Go Back Home
                </Link>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBooking;
