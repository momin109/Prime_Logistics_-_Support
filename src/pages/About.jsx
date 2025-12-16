import React from "react";
// import HeroSection from "../components/About/HeroSection";
import LeadershipTeam from "../components/About/LeadershipTeam";
import CustomsFreight from "../components/About/CustomsFreight";
import Multimodal from "../components/About/Multimodal";
import FullImageHero from "../components/About/FullImageHero";
import Commitments from "../components/About/Commitments";
import HeroContact from "../components/Home/HeroContact";
import DeviceShowcase from "../components/About/DeviceShowcase";
import FreightService from "../components/About/FreightServices";
// import ShamolimaSection from "../components/About/ShamolimaSection";
import ShamolimaHero from "../components/About/HeroSection";
import AnimatedSection from "../components/common/AnimatedSection";

const About = () => {
  return (
    <div>
      <ShamolimaHero />

      <AnimatedSection direction="up">
        <LeadershipTeam />
      </AnimatedSection>

      <AnimatedSection direction="up">
        <FreightService />
      </AnimatedSection>

      <AnimatedSection direction="up">
        <CustomsFreight />
      </AnimatedSection>
      <AnimatedSection direction="up">
        <DeviceShowcase />
      </AnimatedSection>

      <AnimatedSection direction="up">
        <Multimodal />
      </AnimatedSection>

      <AnimatedSection direction="up">
        <FullImageHero />
      </AnimatedSection>
      <AnimatedSection direction="up">
        {" "}
        <Commitments />
      </AnimatedSection>
      <AnimatedSection direction="up">
        {" "}
        <HeroContact />
      </AnimatedSection>
    </div>
  );
};

export default About;
