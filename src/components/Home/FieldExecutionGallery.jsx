import React, { useRef } from "react";
import img1 from "../../assets/project_equipment.webp";
import img2 from "../../assets/fleet_yard.jpg";
import img3 from "../../assets/generator_transformer.jpg";
import { scale, useInView, motion } from "framer-motion";

const galleryData = [
  {
    image: img1,
    title: "Yard Operations",
    description:
      "Multimodal project support and engineered lifts executed by Shamolima teams.",
  },
  {
    image: img2,
    title: "Job Site Highlights",
    description:
      "Onsite commissioning and integrated logistics solutions across Bangladesh.",
  },
  {
    image: img3,
    title: "Heavy Equipment Handling",
    description:
      "Efficient equipment handling and project execution by trained personnel.",
  },
];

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

const imageVariant = {
  hidden: { opacity: 0, scale: 0.65 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.5,
      ease: "easeOut",
    },
  },
};

const FieldExecutionGallery = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  return (
    <section ref={sectionRef} className="py-12 bg-gray-50">
      {/* Subtitle / Intro Text */}
      <motion.div
        variants={textParent}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="text-center mb-10 px-4"
      >
        <motion.p
          variants={textChild}
          className="text-gray-600 max-w-2xl mx-auto"
        >
          Highlights from our yards & job sites. Explore select shots from
          multimodal projects, engineered lifts and commissioning support
          executed by Shamolima teams.
        </motion.p>
      </motion.div>

      {/* Gallery Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
        {galleryData.map((item, index) => (
          <motion.div
            variants={imageVariant}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            key={index}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
          >
            <img
              src={item.image}
              alt={`Gallery ${index + 1}`}
              className="w-full h-72 sm:h-80 lg:h-96 object-cover"
            />
            <div className="p-4">
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FieldExecutionGallery;
