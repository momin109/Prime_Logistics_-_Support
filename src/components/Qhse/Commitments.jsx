import React from "react";
import { House } from "lucide-react";

const steps = [
  {
    numbers: "01",
    title: "Planning & Engineering",
    description:
      "Two master contracts with Chevron for Customs Clearance & Transportation and Heavy Equipment Rental, covering long-term project support for onshore operations.",
  },
  {
    numbers: "02",
    title: "Planning & Design",
    description:
      "Two master contracts with Chevron for Customs Clearance & Transportation and Heavy Equipment Rental, covering long-term project support for onshore operations.",
  },
  {
    numbers: "03",
    title: "Execution",
    description:
      "Two master contracts with Chevron for Customs Clearance & Transportation and Heavy Equipment Rental, covering long-term project support for onshore operations.",
  },
  {
    numbers: "04",
    title: "Final Handover",
    description:
      "Two master contracts with Chevron for Customs Clearance & Transportation and Heavy Equipment Rental, covering long-term project support for onshore operations.",
  },
  {
    numbers: "05",
    title: "Final Handover",
    description:
      "Two master contracts with Chevron for Customs Clearance & Transportation and Heavy Equipment Rental, covering long-term project support for onshore operations.",
  },
  {
    numbers: "06",
    title: "Final Handover",
    description:
      "Two master contracts with Chevron for Customs Clearance & Transportation and Heavy Equipment Rental, covering long-term project support for onshore operations.",
  },
  {
    numbers: "07",
    title: "Final Handover",
    description:
      "Two master contracts with Chevron for Customs Clearance & Transportation and Heavy Equipment Rental, covering long-term project support for onshore operations.",
  },
];

const Commitments = () => {
  return (
    <section className="bg-gray-100 text-black py-16 px-6 md:px-12">
      {/* Header */}
      <div className=" mb-12 ">
        <h2 className="text-green-600 text-xl font-bold uppercase">
          Our commitments
        </h2>
        <h1 className="text-3xl md:text-5xl font-bold mt-2">
          Embedding quality and safety in every mobilization
        </h1>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((step, index) => (
          <div
            key={index}
            className="relative bg-white rounded-2xl p-6 shadow-lg group"
          >
            {/* Top border line */}
            <div className="absolute top-0 left-0 h-[4px] w-0 bg-green-500 rounded-t transition-all duration-500 group-hover:w-full z-10"></div>

            {/* Icon */}
            <div>
              <span className="bg-green-200 p-4 font-bold text-white rounded-md inline-flex items-center justify-center transition-all duration-500 group-hover:bg-green-900 group-hover:rotate-6 group-hover:scale-110">
                <House
                  size={24}
                  className="text-green-700 group-hover:text-white"
                />
              </span>
            </div>

            <div className="mb-4">
              {/* Title & Description */}
              <h3 className="text-xl font-semibold mb-2 mt-8">{step.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{step.description}</p>

              {/* Location */}
              {step.location && (
                <p>
                  Location:
                  <span className="mt-1 text-gray-400 text-sm">
                    {step.location}
                  </span>
                </p>
              )}

              {/* Equipment List */}
              {step.equipment && step.equipment.length > 0 && (
                <div className="ml-4 flex flex-wrap gap-2 mt-4">
                  {step.equipment.map((item, idx) => (
                    <span
                      key={idx}
                      className="border border-green-800 text-green-800 px-3 py-1 rounded-3xl hover:bg-green-800 hover:text-white transition-all duration-300 transform hover:-translate-y-1"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Commitments;
