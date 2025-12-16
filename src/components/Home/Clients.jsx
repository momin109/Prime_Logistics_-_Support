import React, { useState } from "react";
import client1 from "../../assets/weatherford.png";
import client2 from "../../assets/ongc.png";
import client3 from "../../assets/tullow.png";
import client4 from "../../assets/toshiba.png";
import client5 from "../../assets/siemens.png";
import client6 from "../../assets/schlumberger.png";
import client7 from "../../assets/santos.png";
import client8 from "../../assets/oxy.png";

const Clients = () => {
  const [isHovered, setIsHovered] = useState(false);

  const logos = [
    client1,
    client2,
    client3,
    client4,
    client5,
    client6,
    client7,
    client8,
  ];

  // const bgColors = [
  //   "bg-gray-100",
  //   "bg-gray-200",
  //   "bg-gray-300",
  //   "bg-gray-400",
  //   "bg-gray-500",
  //   "bg-gray-600",
  //   "bg-gray-700",
  //   "bg-gray-800",
  // ];

  return (
    <section className="bg-white py-16 px-6 md:px-12 overflow-hidden">
      {/* Header */}
      <div className="mb-8 text-center">
        <h2 className="text-xl font-bold text-green-600">Clients</h2>
        <h1 className="text-gray-900 font-bold text-2xl md:text-4xl">
          Trusted by operators & EPCs
        </h1>
      </div>

      {/* Scrolling Logos */}
      <div
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="overflow-hidden relative w-full">
          <div className="flex gap-6 md:gap-30 animate-scroll">
            {[...logos, ...logos].map((logo, i) => (
              <div
                key={i}
                className="bg-gray-100 flex items-center justify-center py-4 px-2 rounded-xl min-w-[180px] md:min-w-[120px]"
              >
                <img
                  src={logo}
                  alt={`Client logo ${i + 1}`}
                  className="h-14 w-auto opacity-90"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Text */}
      <p className="text-gray-500 mt-10 max-w-2xl mx-auto text-center text-sm md:text-base">
        Trusted by leading companies in energy, infrastructure, and industrial
        sectors.
      </p>
    </section>
  );
};

export default Clients;
