import React from "react";
import heroImage from "../../assets/port_image.jpg"; // এখানে নিজের image path ব্যবহার করবে

const FullImageHero = () => {
  return (
    <section className="w-full h-[80vh] md:h-[100vh] relative overflow-hidden">
      {/* Full Image */}
      <img src={heroImage} alt="Hero" className="w-full h-full object-cover" />

      {/* Optional overlay for darkening */}
      <div className="absolute inset-0 bg-black/30"></div>
    </section>
  );
};

export default FullImageHero;
