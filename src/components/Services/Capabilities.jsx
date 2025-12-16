import React from "react";
import { House } from "lucide-react";
import { FaArrowRight } from "react-icons/fa";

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

const Capabilities = () => {
  return (
    <section className="bg-gray-100 text-black py-16 px-6 md:px-12">
      {/* Header */}
      <div className=" mb-12 max-w-3xl">
        <h2 className="text-green-600 text-xl font-bold uppercase">
          Capabilities
        </h2>
        <h1 className="text-3xl md:text-5xl font-bold mt-2">
          Choose a discipline to explore scope & references
        </h1>
        <p>
          Each service links to case studies, gallery references and typical
          execution scope.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((step, index) => (
          <div
            key={index}
            className="relative bg-white rounded-2xl p-5 sm:p-6 shadow-lg group overflow-hidden"
          >
            {/* Top border line */}
            <div className="absolute top-0 left-0 h-[4px] w-0 bg-green-500 rounded-t transition-all duration-500 group-hover:w-full z-10"></div>

            {/* Top Section: Number + Icon */}
            <div className="flex items-center justify-between mb-4">
              {/* Number */}
              <span className="bg-green-700 w-10 h-10 text-white font-bold rounded-md flex items-center justify-center transition-all duration-500 group-hover:bg-green-900 group-hover:scale-110">
                {step.numbers}
              </span>

              {/* House Icon */}
              <span className="bg-green-200 w-10 h-10 rounded-md flex items-center justify-center transition-all duration-500 group-hover:bg-green-900 group-hover:rotate-6 group-hover:scale-110">
                <House
                  size={22}
                  className="text-green-700 group-hover:text-white"
                />
              </span>
            </div>

            {/* Title & Description */}
            <div className="mb-4">
              <h3 className="text-lg sm:text-xl font-semibold mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>

            {/* Location */}
            {step.location && (
              <div className="text-sm text-gray-500 mb-3">
                <span className="font-semibold text-gray-700">Location: </span>
                {step.location}
              </div>
            )}

            {/* Equipment List */}
            {step.equipment && step.equipment.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {step.equipment.map((item, idx) => (
                  <span
                    key={idx}
                    className="border border-green-700 text-green-700 px-3 py-1 text-xs sm:text-sm rounded-3xl hover:bg-green-700 hover:text-white transition-all duration-300 transform hover:-translate-y-1"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}

            {/* Arrow Icon — নিচে ডান পাশে */}
            <div className="absolute bottom-8 right-8 text-green-600 group-hover:text-green-800 transition-transform duration-300 group-hover:translate-x-1">
              <FaArrowRight size={16} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Capabilities;
