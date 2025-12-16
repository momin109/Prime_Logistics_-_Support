import { scale } from "framer-motion";
import sampleVideo from "../../assets/shamolima_promo.mp4";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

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

const videoVariant = {
  hidden: { opacity: 0, scale: 0.65 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.5, ease: "easeOut" },
  },
};

const WatchOurStory = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="w-full bg-black text-white py-20 px-6">
      <motion.div
        variants={textParent}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className=" flex flex-col items-center "
      >
        {/**subtitle  */}
        <motion.h4
          variants={textChild}
          style={{ letterSpacing: "0.3em" }}
          className="text-green-500 text-base md:text-lg "
        >
          Watch Our Story
        </motion.h4>

        {/** Title */}
        <motion.h1
          variants={textChild}
          className="text-white text-2xl md:text-5xl font-bold"
        >
          Shamolima in Action
        </motion.h1>

        {/**description */}
        <motion.p
          variants={textChild}
          className=" text-gray-100 text-base sm:text-lg mt-6 max-w-2xl text-center"
        >
          Discover how we deliver integrated logistics solutions across
          Bangladesh — from heavy haul to final commissioning.
        </motion.p>
      </motion.div>

      {/**Video */}
      <motion.div
        variants={videoVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="mt-12 flex justify-center "
      >
        <video
          src={sampleVideo}
          controls
          className="w-full max-w-6xl rounded-lg shadow-lg"
        ></video>
      </motion.div>
    </section>
  );
};

export default WatchOurStory;
