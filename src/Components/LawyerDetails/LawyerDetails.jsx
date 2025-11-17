import { TbSquareRoundedLetterR } from "react-icons/tb";
import { useLoaderData } from "react-router";
import AppointmentCard from "../AppointmentCard/AppoinmentCard";

const LawyerDetails = () => {
  const lawyerData = useLoaderData();
  console.log(lawyerData);
  const {
    id,
    name,
    image,
    experience,
    license_number,
    availability,
    speciality,
    fee,
  } = lawyerData;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20">
      {/* Header Section */}
      <div className="max-w-full text-center space-y-3 mx-auto p-6 sm:p-8 lg:p-10 py-6 sm:py-8 my-4 bg-gray-200 rounded-2xl sm:rounded-3xl">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold">
          Lawyer's Profile Details
        </h1>
        <p className="text-sm sm:text-base text-gray-700">
          Specialized in Bangladesh's key legal areas from RMG compliance to
          cyber laws, our bilingual (Bangla/English) lawyers combine local
          expertise with strategic counsel. With proven courtroom success and
          transparent BDT fees, they deliver tailored solutions for your unique
          needs. Excellence and clarity define every representation.
        </p>
      </div>

      {/* Lawyer Profile Card */}
      <div>
        <div className="flex flex-col lg:flex-row justify-between border-2 my-6 sm:my-10 border-green-500 shadow-sm p-4 sm:p-6 rounded-lg items-center gap-6">
          {/* Image Section - Made larger and more prominent */}
          <div className="p-3 bg-green-100 rounded-2xl w-full lg:w-80 flex justify-center">
            <img
              className="w-64 h-64 sm:w-72 sm:h-72 lg:w-64 lg:h-64 object-cover rounded-lg shadow-md"
              src={image}
              alt={`${name} - ${speciality}`}
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/300x300/4ADE80/FFFFFF?text=Lawyer+Image";
              }}
            />
          </div>

          {/* Content Section */}
          <div className="flex-1 w-full space-y-4 sm:space-y-5">
            {/* Experience Badge */}
            <div className="flex justify-center lg:justify-start">
              <p className="text-blue-600 rounded-3xl bg-sky-100 px-6 py-3 text-base sm:text-lg font-semibold w-fit">
                {experience} years+ experience
              </p>
            </div>

            {/* Lawyer Information */}
            <div className="flex flex-col gap-4 sm:gap-5">
              {/* Name */}
              <div className="text-center lg:text-left">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-800">
                  {name}
                </h3>
              </div>

              {/* Speciality */}
              <div className="text-center lg:text-left">
                <p className="text-lg sm:text-xl text-green-700 font-semibold">
                  {speciality}
                </p>
              </div>

              {/* License */}
              <div className="flex justify-center lg:justify-start">
                <p className="flex items-center text-base sm:text-lg text-gray-700 bg-gray-100 px-4 py-2 rounded-lg">
                  <TbSquareRoundedLetterR
                    size={20}
                    className="mr-2 flex-shrink-0 text-green-600"
                  />
                  License No: BD{license_number}
                </p>
              </div>

              {/* Availability */}
              <div className="flex flex-col items-center lg:items-start gap-3">
                <strong className="text-lg font-semibold text-gray-800">
                  Availability:
                </strong>
                <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                  {availability.map((availableDay, index) => (
                    <p
                      key={index}
                      className="text-amber-700 border border-amber-500 px-4 py-2 bg-amber-50 rounded-xl text-sm font-medium shadow-sm"
                    >
                      {availableDay}
                    </p>
                  ))}
                </div>
              </div>

              {/* Consultation Fee */}
              <div className="text-center lg:text-left">
                <p className="text-lg sm:text-xl">
                  <strong className="font-bold text-gray-800">
                    Consultation Fee:{" "}
                  </strong>
                  <span className="text-green-700 font-bold text-xl">
                    Tk: {fee.toLocaleString()}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Appointment Card */}
      <AppointmentCard
        id={id}
        lawyerData={lawyerData}
        availability={availability}
      />
    </div>
  );
};

export default LawyerDetails;
