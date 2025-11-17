import React from "react";
import banner from "../../assets/banner-img-1.png";

const Banner = () => {
  const scrollToLawyers = () => {
    const lawyerSection = document.getElementById("lawyers-section");
    if (lawyerSection) {
      lawyerSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="max-w-2xl md:max-w-screen md:mt-1 mb-20 md:px-20">
      <div
        className="relative min-w-sm md:mx-w-7xl flex bg-cover bg-center justify-center items-center md:rounded-2xl min-h-[80vh] mx-auto bg-no-repeat"
        style={{ backgroundImage: `url(${banner})` }}
      >
        {/* Elegant Shadow Overlay */}
        <div className="absolute top-1 left-10 right-10 h-40 bg-gradient-to-b from-black/80 to-transparent pointer-events-none md:rounded-2xl"></div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl px-6 md:px-10 text-center">
          <h1 className="text-2xl md:text-5xl lg:text-4xl font-bold text-white leading-tight">
            It avoids subjective claims or exaggeration that might raise red
            flags legally
          </h1>
          <p className="text-gray-200 text-sm md:text-xl mt-6 leading-relaxed">
            Our platform connects you with verified, experienced doctors across
            various specialties — all at your convenience. Whether it's a
            routine checkup or urgent consultation, book appointments in minutes
            and receive quality care you can trust.
          </p>
          {/* Button */}
          <div className="flex justify-center mt-8">
            <button
              onClick={scrollToLawyers}
              className="px-8 py-3 bg-transparent border border-white text-white text-sm font-light tracking-widest hover:bg-white hover:text-gray-900 transition duration-300 uppercase"
            >
              BOOK APPOINTMENT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
