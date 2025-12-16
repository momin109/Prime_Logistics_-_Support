import React, { useState, useRef } from "react";
import heroImage1 from "../../assets/project_equipment.webp";
import heroImage2 from "../../assets/fleet_yard.jpg";
import heroImage3 from "../../assets/generator_transformer.jpg";
import CardNumber from "../common/CardNumber";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  stagger,
  scale,
} from "framer-motion";

const cards = [
  { number: "40+", title: "Planning", subtitle: "Strategic project planning" },
  { number: "200+", title: "Execution", subtitle: "On-time project delivery" },
  { number: "1.5M+", title: "Monitoring", subtitle: "Quality & safety checks" },
  { number: "99%", title: "Support", subtitle: "End-to-end logistics support" },
];

const buttonText = [
  "Project Support",
  "Heavy Material Transport",
  "Shipping & Customs",
  "Since 1983",
];

//animation variants
const textParent = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.3, delayChildren: 0.5 } },
};

const textChild = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const cardVariant = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const bgImages = [heroImage1, heroImage2, heroImage3];
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, margin: "-100px" });

  // parallax motion
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, -80]);

  const handleChangeImage = (index) => setActiveIndex(index);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[130vh] bg-cover bg-center flex items-center justify-center transition-all duration-700"
      style={{ backgroundImage: `url(${bgImages[activeIndex]})` }}
    >
      {/* Overlay */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 min-h-[144vh] bg-black/60"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6 }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 w-full px-6 sm:px-12 py-16 flex flex-col lg:flex-row items-center justify-between gap-10"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={textParent}
      >
        {/* Left Text Section */}
        <motion.div
          className="text-white text-center lg:text-left max-w-xl mt-20"
          variants={textParent}
        >
          <motion.h4
            className="text-base md:text-lg text-green-500 tracking-[0.3em]"
            variants={textChild}
          >
            Shamolima Limited
          </motion.h4>

          <motion.h1
            className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-none mt-3"
            variants={textChild}
          >
            Project Support Logistics & Transportation
          </motion.h1>

          <motion.p
            className="mt-6 text-base sm:text-lg text-gray-200"
            variants={textChild}
          >
            End-to-end support including equipment rentals, oil & gas services,
            shipping, and customs clearance for major projects across
            Bangladesh.
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="flex flex-wrap justify-center lg:justify-start gap-3 mt-8"
            variants={textChild}
          >
            {buttonText.map((text, index) => (
              <motion.button
                key={index}
                className="bg-gray-900 text-white text-sm border border-white px-6 py-1.5 rounded hover:bg-gray-800 transition-all duration-300 tracking-[0.25em]"
                variants={textChild}
              >
                {text}
              </motion.button>
            ))}
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center lg:justify-start gap-4 mt-8"
            variants={textChild}
          >
            <motion.button
              className="bg-[#48eda3] hover:bg-[#0bbf4d] text-white text-sm sm:text-base font-semibold px-8 py-3 rounded rounded-br-3xl transition-all duration-300 shadow-md"
              variants={textParent}
            >
              START A PROJECT BRIEF
            </motion.button>

            <motion.button
              className="border border-white text-white text-sm font-semibold px-8 py-3 rounded rounded-br-3xl transition-all duration-300 backdrop-blur-md tracking-[0.3em]"
              variants={textParent}
            >
              EXPLORE SERVICE
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Cards */}
        <motion.div
          className="grid text-white grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 gap-3 sm:gap-4 w-full lg:w-auto"
          variants={textChild}
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              className="bg-[#151E2F]/90 backdrop-blur-md p-4 sm:p-8 rounded-xl flex flex-col items-start text-left z-20 w-[130px] sm:w-[260px] md:w-[260px] h-[130px] sm:h-[160px] md:h-[180px]"
              variants={textChild}
            >
              <CardNumber number={card.number} />
              <motion.h3
                className="mt-2 text-base sm:text-xl font-semibold"
                variants={textChild}
              >
                {card.title}
              </motion.h3>
              <motion.p className="mt-1 text-[10px] sm:text-sm text-gray-200">
                {card.subtitle}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Slider Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4 z-20">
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
