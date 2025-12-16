import React from "react";
import hero from "../../assets/truck.jpg"; // নিজের hero image path দিন
import smallImage from "../../assets/ims_badge.jpg"; // ছোট image path দিন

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
    image: smallImage, // ✅ শুধু এই কার্ডে ছোট ইমেজ থাকবে
  },
];

const AboutSection = () => {
  return (
    <section className="w-full">
      {/* ✅ Hero Section */}
      <div className="relative w-full h-[80vh] hidden md:block">
        <img src={hero} alt="Hero" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* ✅ Text + Cards Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* বাম দিকের সবুজ টেক্সট */}
          <div className="bg-[#0D5550] md:-mt-32 mt-16 text-white rounded-2xl px-4 md:px-12 py-4 md:py-16 z-10">
            <h2 className="text-2xl font-bold mb-4 text-green-600">
              Shamolima Limited
            </h2>
            <h3 className="text-2xl md:text-4xl font-semibold mb-6">
              Your Gateway to Seamless Global Trade and Logistics Excellence
            </h3>
            <p className="leading-relaxed">
              Since 1983, Shamolima has been pioneering global trade with
              unparalleled shipping services, combining state-of-the-art
              technology with decades of expertise. We streamline customs,
              freight forwarding, and logistics to deliver faster borders and
              smarter solutions committed to excellence in every journey from
              origin to destination.
            </p>
          </div>

          {/* ডান দিকের milestones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-start justify-center relative group overflow-hidden"
              >
                {milestone.image ? (
                  //  Only the last card will show the image.
                  <img
                    src={milestone.image}
                    alt={`Milestone ${index + 1}`}
                    className="w-24 h-24 object-contain mx-auto"
                  />
                ) : (
                  // Hovering over another card will bring up a border animation.
                  <>
                    {/* Animated Left Border */}
                    <span className="absolute left-0 top-0 h-0 w-[3px] bg-green-600 transition-all duration-300 ease-out group-hover:h-full"></span>

                    {/* Content */}
                    <span className="text-green-600 font-bold text-lg mb-1 block">
                      {milestone.year}
                    </span>
                    <h4 className="font-semibold text-md mb-2">
                      {milestone.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {milestone.description}
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
