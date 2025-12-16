import React from "react";
import HeroSection from "../components/Contacts/HeroSections";
import ContactForm from "../components/Contacts/ContactForm";
import Map from "../components/Contacts/Map";
import AnimatedSection from "../components/common/AnimatedSection";

const Contact = () => {
  return (
    <div>
      <HeroSection />
      <AnimatedSection direction="up">
        <ContactForm />
      </AnimatedSection>

      <AnimatedSection direction="up">
        <Map />
      </AnimatedSection>
    </div>
  );
};

export default Contact;
