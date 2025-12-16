import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "react-countup";

const CardNumber = ({ number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-50px" });

  const numericValue = parseFloat(number.replace(/[^\d.]/g, ""));
  const suffix = number.replace(/[0-9.]/g, "");

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: -20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-xl sm:text-4xl font-bold"
    >
      {isInView && (
        <CountUp
          key={isInView ? "visible" : "hidden"} // re-render trigger
          start={0}
          end={numericValue}
          duration={1.8}
          separator=","
          decimals={numericValue % 1 !== 0 ? 1 : 0}
          suffix={suffix}
        />
      )}
    </motion.span>
  );
};

export default CardNumber;
