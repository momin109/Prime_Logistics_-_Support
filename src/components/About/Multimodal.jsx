const steps = [
  {
    title: "Planning & Engineering",
    description:
      "We begin every project with a deep dive into the scope, conducting feasibility studies and creating robust operational plans.",
  },
  {
    title: "Planning & Design",
    description:
      "Detailed planning, resource allocation, and design to ensure smooth execution.",
  },
  {
    title: "Execution",
    description:
      "On-site delivery, heavy haul, lifting, and logistics support with full monitoring.",
  },
  {
    title: "Final Handover",
    description:
      "Completion of project with quality checks, documentation, and client handover.",
  },
];

import { FaCheckCircle } from "react-icons/fa";

const Multimodal = () => {
  return (
    <section className="bg-white text-black py-16 px-6 md:px-12">
      <div className="mb-12">
        <h2 className="font-semibold text-green-500">How we deliver</h2>
        <h1 className="text-3xl md:text-5xl font-bold">
          Lifecycle support from first brief to final handover.
        </h1>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-white border-2 border-gray-100 rounded-2xl p-6 shadow-md hover:shadow-xl transition relative flex flex-col gap-4"
          >
            {/* Icon */}
            <div className="flex justify-start">
              <FaCheckCircle className="text-green-600 text-3xl" />
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold">{step.title}</h3>

            {/* Description */}
            <p className="text-gray-600 text-sm">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Multimodal;
