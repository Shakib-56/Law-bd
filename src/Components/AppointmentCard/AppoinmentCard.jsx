import { useContext, useEffect, useState } from "react";
import { BsExclamationSquare } from "react-icons/bs";
import { Link, Navigate, useNavigate } from "react-router";
import MyBookingContextProvider from "../../Context/MyBookingContextProvider";
import { ToastContainer } from "react-toastify";
import MyBookingsContext from "../../Context/MyBookingContext";

const AppointmentCard = ({ availability, lawyerData }) => {
  const [Avilable, setAvilable] = useState(false);
  const today = new Date();
  const { addBooking } = useContext(MyBookingsContext);

  let localeDate = today.toLocaleDateString("en-US", {
    timeZone: "Asia/Dhaka",
  });
  const weekdays = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const dateObj = new Date(localeDate);
  const weekday = weekdays[dateObj.getDay()];
  console.log(weekday);

  const navigate = useNavigate();

  const handleBooking = () => {
    addBooking(lawyerData);
    navigate("/my-bookings", { state: { lawyerData } });
  };

  useEffect(() => {
    if (availability.length !== 0) {
      const isAvailable = availability.some((day) => day === weekday);
      setAvilable(isAvailable);
    } else {
      setAvilable(false);
    }
  }, [availability, weekday]);

  return (
    <div>
      <div className="border-2 p-4 sm:p-6 my-4 rounded-2xl sm:rounded-3xl border-green-600">
        {/* Header Section */}
        <div className="text-center border-b-2 py-3 sm:py-4 border-dashed border-gray-300">
          <h2 className="text-xl sm:text-2xl font-bold">Book an Appointment</h2>
        </div>

        {/* Availability Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0 border-b border-gray-300 p-3 sm:p-4">
          <p className="text-lg sm:text-xl font-medium w-full sm:w-auto text-center sm:text-left">
            Availability
          </p>
          {Avilable ? (
            <p className="px-4 sm:px-6 py-2 bg-green-100 rounded-2xl text-green-700 text-sm sm:text-base text-center w-full sm:w-auto">
              Lawyer Available Today
            </p>
          ) : (
            <p className="px-4 sm:px-6 py-2 bg-red-100 rounded-2xl text-red-700 text-sm sm:text-base text-center w-full sm:w-auto">
              Not Available
            </p>
          )}
        </div>

        {/* Warning Message */}
        <p className="text-amber-600 bg-amber-100 p-3 rounded-xl text-center flex items-center gap-2 my-4 text-sm sm:text-base">
          <BsExclamationSquare className="flex-shrink-0" />
          Due to high patient volume, we are currently accepting appointments
          for today only. We appreciate your understanding and cooperation.
        </p>

        {/* Book Button */}
        <div className="text-center">
          <button
            onClick={handleBooking}
            className="w-full sm:w-auto px-6 sm:px-8 lg:px-12 xl:px-16 py-3 bg-green-700 cursor-pointer text-white rounded-2xl sm:rounded-3xl text-sm sm:text-base hover:bg-green-800 transition-colors duration-200 font-medium"
            disabled={!Avilable}
          >
            {Avilable ? "Book Appointment Now" : "Not Available for Booking"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppointmentCard;
