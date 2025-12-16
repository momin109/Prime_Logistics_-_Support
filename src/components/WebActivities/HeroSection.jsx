// src/components/HeroSection.jsx
import React, { useState } from "react";
import heroImage1 from "../../assets/project_equipment.webp";
import heroImage2 from "../../assets/fleet_yard.jpg";
import heroImage3 from "../../assets/generator_transformer.jpg";
import CardNumber from "../common/CardNumber";

const cards = [
  { number: "25+", title: "Planning", subtitle: "Strategic project planning" },
  { number: "420+", title: "Execution", subtitle: "On-time project delivery" },
  {
    number: "1,200 km++",
    title: "Monitoring",
    subtitle: "Quality & safety checks",
  },
  {
    number: "24/7",
    title: "Support",
    subtitle: "End-to-end logistics support",
  },
];

const buttonText = [
  "Project Support",
  "Heavy Material Transport",
  "Shipping & Customs",
  "Since 1983",
];

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const bgImages = [heroImage1, heroImage2, heroImage3];

  const handleChangeImage = (index) => {
    setActiveIndex(index);
  };
  return (
    <section
      className="relative min-h-[130vh] bg-cover bg-center flex items-center justify-center"
      // style={{ backgroundImage: `url(${bgImages[activeIndex]})` }}
      style={{ backgroundImage: `url(${bgImages[activeIndex]})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 w-full  px-12 py-16 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Left Text */}
        <div className="text-white text-center lg:text-left max-w-xl mt-20">
          <h4
            className="text-base md:text-lg text-green-500"
            style={{ letterSpacing: "0.3em" }}
          >
            Work Activities
          </h4>
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-none mt-3">
            Integrated logistics in the field
          </h1>
          <p className="mt-6 text-base sm:text-lg text-gray-200">
            Every movement is custom engineered: feasibility studies, corridor
            readiness, lift plans, temporary works and final alignment. We own
            the gear, develop our crews and stay embedded until your cargo is
            commissioned.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-8">
            {buttonText.map((text, index) => (
              <button
                key={index}
                style={{ letterSpacing: "0.25em" }}
                className="bg-gray-900 text-white text-sm border border-white px-6 py-1.5 rounded hover:bg-gray-800 transition-all duration-300"
              >
                {text}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-8">
            <button className="bg-[#48eda3] hover:bg-[#0bbf4d] text-white text-sm sm:text-base font-semibold px-8 py-3 rounded rounded-br-3xl  transition-all duration-300 shadow-md ">
              CONTACT US
            </button>
          </div>
        </div>

        {/* Right Cards */}
        <div className="grid text-white grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 gap-3 sm:gap-4 w-full lg:w-auto">
          {cards.map((card) => (
            <div
              key={card.number}
              className="bg-[#151E2F] backdrop-blur-md p-3 sm:p-10 rounded-xl flex flex-col items-start text-left z-20
                 w-[130px] sm:w-[260px] md:w-[260px]
                 h-[130px] sm:h-[160px] md:h-[180px]"
            >
              {/* <span className="text-xl sm:text-4xl font-bold">
                {card.number}
              </span> */}
              <CardNumber number={card.number} />
              <h3 className="mt-2 text-base sm:text-xl font-semibold">
                {card.title}
              </h3>
              <p className="mt-1 text-[10px] sm:text-sm text-gray-200">
                {card.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/**=== 3 Dots Slider Control === */}

      <div className="absolute bottom-8 mt-8 left-1/2 transform -translate-x-1/2 flex gap-4 z-20">
        {bgImages.map((_, index) => (
          <button
            key={index}
            onClick={() => handleChangeImage(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? "bg-white w-12"
                : "bg-white/40 hover:bg-white/70"
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
