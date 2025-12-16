// ProjectSupport.jsx
import React from "react";
import img1 from "../../assets/ims_badge.jpg";
import img2 from "../../assets/opca.jpg";
import img3 from "../../assets/iso_certificate.jpg";

const Certification = () => {
  return (
    <section className="bg-gray-900 text-white py-20 px-6 md:px-12 mb-20 ">
      <div className="max-w-[1500px] mx-auto flex flex-col md:flex-row items-start gap-12">
        {/* Left Side - Big Text Section */}
        <div className="md:w-[60%] text-white justify-center items-center">
          <p
            style={{ letterSpacing: "0.25em" }}
            className="text-green-600 text-lg font-semibold"
          >
            Certifications
          </p>
          <h2 className="text-2xl md:text-5xl font-bold mb-6 leading-tight">
            Integrated management certificates & memberships
          </h2>
          <p className="text-base md:text-lg  text-gray-400">
            Our IMS certifications and industry memberships evidence the rigor
            we bring to safety, environmental stewardship and quality delivery.
          </p>

          {/** 4 Numbers cards */}
        </div>

        {/* Right Side - Description */}
        <div className="md:w-[40%]  md:text-xl bg-black text-white p-8 rounded-2xl leading-relaxed shadow-xl">
          <h3
            style={{ letterSpacing: "0.4em" }}
            className="text-xl text-gray-400 md:text-sm pb-4"
          >
            Included with every engagement
          </h3>
          <h1 className="text-white text-lg">Route & lift engineering</h1>
          <p className="text-gray-300 text-base">
            Autodesk lift plans, stability checks and corridor readiness
            reports.
          </p>
          <h1 className="text-white text-lg mt-4">
            Certified crews & equipment
          </h1>
          <p className="text-gray-300 text-base">
            Operators, riggers, escort pilots and maintenance teams on rotation.
          </p>
          <h1 className="text-white text-lg mt-4">24/7 reporting</h1>
          <p className="text-gray-300 text-base">
            Progress dashboards, HSE tracking and client comms in real time.
          </p>

          <div className="bg-gray-700  rounded-2xl px-1 py-4 mt-10 pl-6">
            <div className="flex items-center gap-4  justify-center">
              <button className="text bg-green-700 text-white py-2 px-6 rounded-br-2xl tracking-widest text-lg ">
                Download IMS certificate
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certification;
