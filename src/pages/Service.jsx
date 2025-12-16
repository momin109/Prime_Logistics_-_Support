import React from "react";
import HeroSection from "../components/Services/HeroSection";
import Capabilities from "../components/Services/Capabilities";
import Matters from "../components/Services/Matters";
import Started from "../components/Services/Started";
import AnimatedSection from "../components/common/AnimatedSection";

const Service = () => {
  return (
    <div>
      <HeroSection />
      <AnimatedSection direction="up">
        <Capabilities />
      </AnimatedSection>

      <AnimatedSection direction="up">
        {" "}
        <Matters />
      </AnimatedSection>

      <AnimatedSection direction="up">
        {" "}
        <Started />
      </AnimatedSection>
    </div>
  );
};

export default Service;
