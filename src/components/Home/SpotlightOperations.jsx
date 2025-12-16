import React, { useRef } from "react";
import Slider from "react-slick";
import heroImage1 from "../../assets/project_equipment.webp";
import heroImage2 from "../../assets/fleet_yard.jpg";
import heroImage3 from "../../assets/generator_transformer.jpg";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useInView, motion } from "framer-motion";

const textParent = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2, delayChildren: 0.2 },
  },
};

const textChild = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const SpotlightOperations = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const images = [heroImage1, heroImage2, heroImage3];
  const sliderRef = useRef(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    pauseOnHover: true,
  };

  return (
    <section
      ref={sectionRef}
      className="bg-black text-white py-16 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-2 md:px-12 ">
        <motion.div
          variants={textParent}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Header */}
          <motion.h3
            variants={textChild}
            className="text-green-500 font-semibold uppercase tracking-widest mb-2"
          >
            Spotlight operations
          </motion.h3>
          <motion.h1
            variants={textChild}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            What our crews are delivering right now
          </motion.h1>
          <motion.p
            variants={textChild}
            className="text-gray-300 max-w-3xl  mb-10 leading-relaxed"
          >
            Recent heavy haul, lifting, and site support executed across
            Bangladesh. Each move reflects our integrated Shamolima Limited
            approach.
          </motion.p>
        </motion.div>

        {/* Carousel + Outside Buttons */}
        <div className="flex items-center justify-center gap-4 md:gap-8">
          {/* Left Button (Outside Image) */}
          <button
            onClick={() => sliderRef.current.slickPrev()}
            className="bg-white/10 hover:bg-white/30 text-white p-3 rounded-full transition"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          {/* Slider */}
          <div className="max-w-5xl w-full rounded-2xl overflow-hidden shadow-lg">
            <Slider ref={sliderRef} {...settings}>
              {images.map((img, index) => (
                <div key={index} className="relative">
                  <img
                    src={img}
                    alt={`Operation ${index + 1}`}
                    className="w-full h-[420px] object-cover"
                  />
                </div>
              ))}
            </Slider>
          </div>

          {/* Right Button (Outside Image) */}
          <button
            onClick={() => sliderRef.current.slickNext()}
            className="bg-white/10 hover:bg-white/30 text-white p-3 rounded-full transition"
          >
            <ChevronRight className="w-7 h-7" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default SpotlightOperations;
