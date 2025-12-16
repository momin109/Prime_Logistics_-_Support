const steps = [
  {
    number: "01",
    title: "Planning & Engineering",
    description:
      "We begin every project with a deep dive into the scope, conducting feasibility studies and creating robust operational plans.",
    text1: "Route & Site Surveys",
    text2: "Transport & Lift Engineering",
    text3: "Risk Assessment & Method Statements",
  },
  {
    number: "02",
    title: "Planning & Design",
    description:
      "Detailed planning, resource allocation, and design to ensure smooth execution.",
    text1: "Route & Site Surveys",
    text2: "Transport & Lift Engineering",
    text3: "Risk Assessment & Method Statements",
  },
  {
    number: "03",
    title: "Execution",
    description:
      "On-site delivery, heavy haul, lifting, and logistics support with full monitoring.",
    text1: "Route & Site Surveys",
    text2: "Transport & Lift Engineering",
    text3: "Risk Assessment & Method Statements",
  },
  {
    number: "04",
    title: "Final Handover",
    description:
      "Completion of project with quality checks, documentation, and client handover.",
    text1: "Route & Site Surveys",
    text2: "Transport & Lift Engineering",
    text3: "Risk Assessment & Method Statements",
  },
];

const HowWeDeliver = () => {
  return (
    <section className="bg-white text-black py-16 px-6 md:px-12">
      <div className=" mb-12  ">
        <h2 className="font-semibold text-green-500"> How we deliver</h2>
        <h1 className=" text-3xl md:text-5xl font-bold">
          Lifecycle support from first brief to final handover.
        </h1>
      </div>

      {/**cards */}
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6">
        {steps.map((step) => (
          <div
            key={step.number}
            className="bg-white border-2 border-gray-100 rounded-2xl p-6 shadow-md hover:shadow-xl transition relative"
          >
            <div className="absolute -top-5 ">
              <span className="bg-green-900 p-3 font-bold text-3xl text-white rounded-full inline-block text-center ">
                {step.number}
              </span>
            </div>
            <h3 className="text-xl font-semibold mb-2 mt-10">{step.title}</h3>
            <p className="text-gray-600 text-sm mb-4">{step.description}</p>
            <div className="ml-4 flex flex-col gap-2 ">
              <p className="text-gray-600 text-sm">{step.text1}</p>
              <p className="text-gray-600 text-sm">{step.text2}</p>
              <p className="text-gray-600 text-sm">{step.text3}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowWeDeliver;
