import React from "react";

// Example small image for the last card
import smallImage from "../../assets/ims_badge.jpg";

const milestones = [
  {
    year: "1997",
    title: "Expansion",
    description:
      "Expanded fleet and services to support growing energy sector needs.",
  },
  {
    year: "2010",
    title: "ISO Certification",
    description: "Achieved ISO certification for quality management systems.",
  },
  {
    year: "2017",
    title: "Digital Transformation",
    description:
      "Implemented advanced tracking and logistics management systems.",
  },
  {
    year: "2019",
    title: "Regional Growth",
    description: "Expanded operations across multiple regions in Bangladesh.",
  },
  {
    year: "2024",
    title: "Industry Leader",
    description:
      "Recognized as one of Bangladesh's leading project logistics providers.",
  },
  {
    year: "2025",
    title: "Innovation",
    description: "Continuing to deliver cutting-edge logistics solutions.",
    image: smallImage, // only this card has an image
  },
];

const ShamolimaSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row gap-10">
        {/* Left Text Section */}
        <div className="md:w-1/2 -mt-16 bg-[#0D5550] text-white rounded-2xl p-8 flex flex-col justify-center z-20">
          <h2 className="text-3xl font-bold mb-4">Shamolima Limited gg</h2>
          <h3 className="text-xl font-semibold mb-6">
            Your Gateway to Seamless Global Trade and Logistics Excellence
          </h3>
          <p className="text-white">
            Since 1983, Shamolima has been pioneering global trade with
            unparalleled shipping services, combining state-of-the-art
            technology with decades of expertise. We streamline customs, freight
            forwarding, and logistics to deliver faster borders and smarter
            solutions committed to excellence in every journey from origin to
            destination.
          </p>
        </div>

        {/* Right Cards Section */}
        <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {milestones.map((milestone, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-start justify-center"
            >
              {milestone.image ? (
                <img
                  src={milestone.image}
                  alt={`Milestone ${index + 1}`}
                  className="w-16 h-16 object-cover rounded mx-auto"
                />
              ) : (
                <>
                  <span className="text-indigo-600 font-bold text-lg mb-1">
                    {milestone.year}
                  </span>
                  <h4 className="font-semibold text-md mb-2">
                    {milestone.title}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {milestone.description}
                  </p>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShamolimaSection;
