// ProjectSupport.jsx
import React from "react";

const Started = () => {
  return (
    <section className="bg-gray-100 text-black py-20 px-6 md:px-12">
      <div className="max-w-[1500px] mx-auto flex flex-col md:flex-row items-stretch gap-12">
        {/* Left Side - Big Text Section */}
        <div className="md:w-[60%] flex flex-col justify-center">
          <p
            style={{ letterSpacing: "0.25em" }}
            className="text-green-600 text-lg font-semibold"
          >
            Why it matters
          </p>
          <h2 className="text-2xl md:text-5xl font-bold mb-6 leading-tight">
            Integrated execution keeps complex moves predictable
          </h2>
          <p className="text-base md:text-lg text-gray-500">
            We handle permitting, equipment mobilisation, staffing, reporting
            and close-out under one project desk so your team focuses on
            critical milestones.
          </p>
        </div>

        {/* Right Side - Buttons Section */}
        <div className="md:w-[40%] flex flex-col justify-center bg-white text-black p-10 rounded-2xl shadow-xl gap-5 text-center">
          <button className="bg-green-600 text-white py-3 px-6 rounded-xl font-semibold hover:bg-green-700 transition-all duration-300">
            Request a tailored quote
          </button>

          <button className="border-2 border-green-600 text-green-600 py-3 px-6 rounded-xl font-semibold hover:bg-green-600 hover:text-white transition-all duration-300">
            Talk to operations
          </button>
        </div>
      </div>
    </section>
  );
};

export default Started;
