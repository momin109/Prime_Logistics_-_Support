import React from "react";
import showcaseImg from "../../assets/mobile_laptop.png"; // Single image

const DeviceShowcase = () => {
  return (
    <section className="relative flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16 bg-[#F5F4F3] overflow-hidden">
      {/* Left side (Image full width of column) */}
      <div className="flex justify-center items-center w-full md:w-1/2 mb-10 md:mb-0 relative z-10">
        <img
          src={showcaseImg}
          alt="Device Mockup"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right side (Text) */}
      <div className="md:w-1/2 text-left text-gray-900 flex flex-col justify-center h-full z-20">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-snug mb-4">
          Expert <br className="hidden sm:block" />
          Freight Forwarding <br className="hidden sm:block" />
          Services
        </h1>
        <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-md">
          We offer industry-leading logistics tailored for project cargo,
          ensuring safe, timely, and cost-effective delivery across all modes of
          transport.
        </p>
      </div>
    </section>
  );
};

export default DeviceShowcase;
