import React from "react";
import img1 from "../../assets/project_equipment.webp";
import img2 from "../../assets/fleet_yard.jpg";
import img3 from "../../assets/generator_transformer.jpg";
import img4 from "../../assets/project_equipment.webp";
import img5 from "../../assets/fleet_yard.jpg";
import img6 from "../../assets/generator_transformer.jpg";

export default function TrainingInActionGallery() {
  const images = [img1, img2, img3, img4, img5, img6];

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      {/* Title & Subtitle */}
      <div className=" mb-8">
        <h2 className="text-green-600 mt-2 text-lg  md:text-base">
          Training in action
        </h2>
        <p className=" text-3xl md:text-4xl font-bold text-gray-800">
          Hands-on drills & competency refreshers
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {images.map((src, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
          >
            <img
              src={src}
              alt={`Training ${index + 1}`}
              className="w-full h-64 object-cover transform transition-transform duration-300 hover:scale-105"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
