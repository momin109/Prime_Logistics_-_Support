import React from "react";
import heroImage from "../../assets/port_image.jpg"; // এখানে নিজের image path ব্যবহার করবে

const HeroContact = () => {
  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] lg:h-[70vh]">
      {/* Full Image */}
      <img src={heroImage} alt="Hero" className="w-full h-full object-cover" />

      {/* Centered Green overlay */}
      <div className="absolute inset-0 flex justify-center items-center">
        <div className="bg-green-900/85 px-6 py-10 rounded-xl max-w-4xl ">
          <p className="text-white text-base md:text-lg mb-4">
            Enhance your competitive edge in international trade with Shamolima
            — trusted, experienced, and technologically advanced customs
            brokerage and freight forwarding solutions.
          </p>
          <p className="text-white text-sm md:text-base mb-6">
            Contact us today for a personalized consultation and a detailed
            quotation.
          </p>
          <button className="bg-white text-green-600 font-semibold py-3 px-6 rounded-xl hover:bg-green-600 hover:text-white transition-all duration-300">
            Get in Touch
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroContact;
