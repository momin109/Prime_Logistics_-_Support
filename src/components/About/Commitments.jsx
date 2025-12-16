import React from "react";

const commitments = [
  {
    title: "Licensed Professionals",
    description:
      "Our team comprises licensed customs brokers, certified freight forwarders, and industry experts committed to delivering compliant, high-quality service.",
  },
  {
    title: "Value-Added Services",
    description:
      "Beyond basic logistics, we offer warehousing, packaging, labeling, insurance coordination, and cargo consolidation streamlining your supply chain in one integrated solution.",
  },
  {
    title: "Responsive Teams",
    description:
      "With 24/7 operations and dedicated account managers, we are always ready to respond, troubleshoot, and adapt to urgent project needs and shifting requirements.",
  },
  {
    title: "Cutting-Edge Technology",
    description:
      "We leverage modern TMS platforms, digital tracking tools, and data analytics to optimize routes, predict delays, and deliver actionable insights that enhance project efficiency.",
  },
  {
    title: "Efficient Processes",
    description:
      "Streamlined workflows, pre-approved templates, and SOPs reduce paperwork and bureaucracy, helping you clear customs faster and get cargo on-site ahead of schedule.",
  },
  {
    title: "Global Trade Compliance",
    description:
      "Constant legal and regulatory monitoring ensures we stay current with ever-changing trade rules. We proactively guide clients through sanctions, tariffs, and regulatory frameworks.",
  },
  {
    title: "Personalized Client Service",
    description:
      "We build tailored solutions and dedicated project coordination, ensuring each client gets the exact support and communication style that suits their workflow and culture.",
  },
  {
    title: "Sustainable Practices",
    description:
      "Committed to minimizing environmental impact, we optimize routes to reduce emissions, engage in responsible waste management, and pursue green certifications and partnerships.",
  },
];

const Commitments = () => {
  return (
    <section className="bg-gray-50 text-black py-16 px-6 md:px-12">
      {/* Title + Subtitle */}
      <div className="max-w-3xl mx-auto text-center mb-12 ">
        <h2 className="text-gray-900 text-2xl md:text-4xl font-bold mb-2">
          Our Commitment & Advantages
        </h2>
        <p className="text-gray-700 text-base md:text-lg">
          Shamolima delivers excellence across the entire customs brokerage and
          freight forwarding value chain
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {commitments.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
          >
            <h3 className="text-2xl font-bold mb-2 text-gray-900">
              {item.title}
            </h3>
            <p className="text-gray-600 text-sm md:text-base">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Commitments;
