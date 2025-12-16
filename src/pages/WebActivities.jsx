import React from "react";
import HeroSection from "../components/WebActivities/HeroSection";
import IntegratedProject from "../components/WebActivities/IntegratedProject";
import SpotlightOperations from "../components/Home/SpotlightOperations";
import HowWeDeliver from "../components/WebActivities/HowWeDeliver";
import WatchOurStory from "../components/Home/WatchOurStory";
import FieldExecutionGallery from "../components/Home/FieldExecutionGallery";
import Gallery from "../components/WebActivities/Gallery";
import AnimatedSection from "../components/common/AnimatedSection";

const WebActivities = () => {
  return (
    <div>
      <HeroSection />
      <AnimatedSection direction="up">
        {" "}
        <IntegratedProject />
      </AnimatedSection>

      <AnimatedSection direction="up">
        {" "}
        <SpotlightOperations />
      </AnimatedSection>

      <AnimatedSection direction="up">
        {" "}
        <HowWeDeliver />
      </AnimatedSection>

      <AnimatedSection direction="up">
        {" "}
        <Gallery />
      </AnimatedSection>
    </div>
  );
};

export default WebActivities;
