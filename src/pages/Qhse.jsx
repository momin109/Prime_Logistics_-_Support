import React from "react";
import HeroSection from "../components/Qhse/HeroSection";
import Commitments from "../components/Qhse/Commitments";
import Certifications from "../components/Qhse/Certifications";
import TrainingInActionGallery from "../components/Qhse/TrainingInActionGallery";
import AnimatedSection from "../components/common/AnimatedSection";

const Qhse = () => {
  return (
    <div>
      <HeroSection />

      <AnimatedSection direction="up">
        {" "}
        <Commitments />
      </AnimatedSection>

      <AnimatedSection direction="up">
        <TrainingInActionGallery />
      </AnimatedSection>

      <AnimatedSection direction="up">
        {" "}
        <Certifications />
      </AnimatedSection>
    </div>
  );
};

export default Qhse;
