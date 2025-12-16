import React from "react";
import sideImage from "../../assets/custom_broker.png"; // নিজের image path

const features = [
  "Customs clearance and compliance management",
  "Freight forwarding (sea, air, inland)",
  "Import/export documentation and tariff classification",
  "Barge operations and jetty handling",
  "Warehousing and distribution",
  "Real-time shipment tracking",
];

const FreightService = () => {
  return (
    <section className="overflow-hidden" style={{ backgroundColor: "#0F4C5C" }}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start gap-8">
        {/* Left Text */}
        <div className="md:w-1/2 text-white flex flex-col content-center justify-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-6">
            Customs Brokerage & Freight Forwarding
          </h1>
          <ul className="list-disc pl-5 text-gray-100 space-y-2">
            {features.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <img
            src={sideImage}
            alt="Customs & Freight"
            className="w-full h-auto md:max-w-md lg:max-w-lg xl:max-w-xl object-cover rounded-xl shadow-lg translate-x-0 md:translate-x-16 lg:translate-x-32"
          />
        </div>
      </div>
    </section>
  );
};

export default FreightService;
