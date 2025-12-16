// ProjectSupport.jsx
import React from "react";
import { FaHome } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";

const cards = [
  {
    cardNumbers: "01",
    title: "Equipment Rentals",
    description:
      "Certified Cranes, Trailers, Forklifts, and a wide range of heavy equipment to support any project requirement.",
  },
  {
    cardNumbers: "02",
    title: "Oil, Gas & Power",
    description:
      "Extensive knowledge and experience in moving Rigs, drilling equipment, and supporting the energy sector.",
  },
  {
    cardNumbers: "03",
    title: "Shipping & Customs",
    description:
      "Actively engaged in Shipping, Freight Forwarding, and Customs Clearance for infrastructure and development projects.",
  },
  {
    cardNumbers: "04",
    title: "Complete Site Services",
    description:
      "Includes warehousing, crew handling, and certified manpower to ensure seamless on-site operations.",
  },
];

const IntegratedProject = () => {
  return (
    <section className="bg-gray-100 text-black py-20 px-6 md:px-12">
      <div className="max-w-[1500px] mx-auto flex flex-col md:flex-row items-start gap-12">
        {/* Left Side - Big Text Section */}
        <div className="md:w-[60%] text-black ">
          <p
            style={{ letterSpacing: "0.25em" }}
            className="text-green-600 text-lg font-semibold"
          >
            Integrated project logistics
          </p>
          <h2 className="text-2xl md:text-5xl font-bold mb-6 leading-tight">
            End-to-end support for energy, infrastructure and industrial moves
          </h2>
          <p className="text-base md:text-lg  text-gray-600">
            Every movement is custom engineered: feasibility studies, corridor
            readiness, lift plans, temporary works and final alignment. We own
            the gear, develop our crews and stay embedded until your cargo is
            commissioned.
          </p>

          {/** 4 Numbers cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
            {cards.map((card, index) => (
              <div
                key={index}
                className="relative bg-white p-6 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300  group"
              >
                {/* Top Line (optional) */}
                <div className="absolute top-0 left-0 h-[4px] w-0 bg-green-500 rounded-t transition-all duration-500 group-hover:w-full z-10"></div>

                {/* Card Number */}
                <div className="flex flex-row justify-between">
                  <span className="flex items-center justify-center w-10 h-8 rounded-xl bg-gray-300  text-green-500 text-lg font-bold mb-4 ">
                    {card.cardNumbers}
                  </span>
                  <span className="flex items-center justify-center w-10 h-10 rounded-md bg-gray-300  text-green-300 group-hover:text-white text-xl font-bold mb-4 transition-all duration-300 group-hover:bg-green-900 group-hover:rotate-8 group-hover:scale-125">
                    <FaHome />
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-semibold text-black mb-3">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                  {card.description}
                </p>
                <div className="flex justify-end">
                  <FaArrowRight className="text-green-700 text-lg group-hover:scale-105 " />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Description */}
        <div className="md:w-[40%]  md:text-xl bg-black text-white p-8 rounded-2xl leading-relaxed shadow-xl">
          <h3
            style={{ letterSpacing: "0.4em" }}
            className="text-xl text-gray-400 md:text-sm pb-4"
          >
            Why teams choose Shamolima
          </h3>
          <h1 className="text-white text-lg">Professional & Safe Support</h1>
          <p className="text-gray-300 text-base">
            We provide support with certified equipment and trained manpower,
            ensuring you can relax while we manage your project.
          </p>
          <h1 className="text-white text-lg mt-4">Commitment to Quality</h1>
          <p className="text-gray-300 text-base">
            Firmly committed to achieving client satisfaction by fulfilling
            various needs through excellence, innovation, and continual
            improvement.
          </p>
          <h1 className="text-white text-lg mt-4">Focus on QHSE</h1>
          <p className="text-gray-300 text-base">
            We are committed to preventing injury and ill health by providing a
            healthy working environment and minimizing all risks.
          </p>
          <h1 className="text-white text-lg mt-4">Regulatory Compliance</h1>
          <p className="text-gray-300 text-base">
            We are determined to comply with all applicable regulatory and legal
            requirements related to our products and services.
          </p>

          <div className="bg-gray-700 mt-8 p-3 rounded-2xl">
            <h2 className="text-base">Need mobilisation expertise? </h2>{" "}
            <h2 className="text-base">
              Email: <span className="text-green-600">info@shamolima.com</span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntegratedProject;
