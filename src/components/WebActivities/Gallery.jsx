import React from "react";
import img1 from "../../assets/project_equipment.webp";
import img2 from "../../assets/fleet_yard.jpg";
import img3 from "../../assets/generator_transformer.jpg";
import img4 from "../../assets/project_equipment.webp";
import img5 from "../../assets/fleet_yard.jpg";
import img6 from "../../assets/generator_transformer.jpg";

const Gallery = () => {
  const galleryItems = [
    { image: img1, name: "Jetty Operation, Chattogram" },
    { image: img2, name: "Heavy Lift Execution" },
    { image: img3, name: "Warehouse Operations" },
    { image: img4, name: "Project Cargo Handling" },
    { image: img5, name: "Power Plant Equipment Move" },
    { image: img6, name: "On-site Commissioning" },
  ];

  return (
    <section className="bg-gray-50 py-16 px-6 md:px-12 lg:px-20">
      {/* Header */}
      <div className=" mb-12">
        <h2 className="text-lg   text-green-600">Field Execution Gallery</h2>
        <p className="text-3xl md:text-5xl font-bold text-gray-900 mt-2">
          Highlights from our yards & job sites
        </p>
        <p className="text-gray-500 mt-4 text-lg max-w-3xl">
          Explore select shots from multimodal projects, engineered lifts and
          commissioning support executed by Shamolima teams.
        </p>
      </div>

      {/* Gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {galleryItems.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center group"
          >
            <div className="overflow-hidden rounded-2xl shadow-md hover:shadow-lg transition-transform duration-300 hover:scale-105 w-full">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-64 object-cover"
              />
            </div>
            <p className="mt-3 text-sm text-gray-600 font-medium group-hover:text-gray-800 transition-colors duration-200">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
