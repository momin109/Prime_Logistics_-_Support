import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { FaHouse } from "react-icons/fa6";

const ContactForm = () => {
  const cards = [
    {
      title: "Dhaka HQ",
      address:
        "Naseem Chamber, 3rd Floor, 21 Dilkusha Commercial Area, Dhaka 1000",
      numbers: ["+880 1234 567890", "+880 9876 543210"],
      email: "info@shamolima.com",
    },
    {
      title: "Corporate Office",
      address:
        "Naseem Chamber, 3rd Floor, 21 Dilkusha Commercial Area, Dhaka 1000",
      numbers: ["+880 1923 456789"],
      email: "support@shamolima.com",
    },
    {
      title: "Chattagram office",
      address:
        "Naseem Chamber, 3rd Floor, 21 Dilkusha Commercial Area, Dhaka 1000",
      numbers: ["+65 5555 5555", "+65 4444 4444"],
      email: "global@shamolima.com",
    },
  ];

  return (
    <section className="w-full py-16 bg-gray-50">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 px-6">
        {/* Left Side - Cards */}
        <div className="flex flex-col gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="relative bg-white rounded-xl shadow-md hover:shadow-2xl p-6 border border-gray-200 transition-all group "
            >
              {/* Top row: HQ badge (left) and icon (right) */}
              <div className="flex items-center justify-between mb-4 px-4">
                <div className="bg-green-600 text-white text-sm font-semibold px-4  py-1 rounded-full group-hover:scale-125">
                  HQ
                </div>
                <div className="text-green-600 bg-green-200 p-2 rounded-xl transition-all duration-300 group-hover:-rotate-15 group-hover:scale-125  ">
                  <FaMapMarkerAlt size={28} />
                </div>
              </div>

              {/* Content */}
              <div className="text-left p-1 md:p-4">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {card.title}
                </h3>
                <p className="flex items-center gap-2 text-gray-700 mb-4">
                  <FaHouse className="text-green-500" /> {card.address}
                </p>

                {/* Numbers (one line) */}
                <p className="flex items-center gap-2 text-gray-700 mb-4">
                  <FaPhoneAlt className="text-green-500" />
                  {card.numbers.join(", ")}
                </p>

                {/* Email */}
                <p className="flex items-center gap-2 text-gray-700">
                  <FaEnvelope className="text-green-500" /> {card.email}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side - Contact Form */}
        <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-200">
          <h3 className="text-2xl font-semibold text-green-600 mb-6">
            Contact Us
          </h3>
          <form className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row gap-4 ">
              <input
                type="text"
                placeholder="Your Name"
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500 w-full"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500 w-full"
              />
            </div>
            <input
              type="tel"
              placeholder="Your phone (optional)"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <input
              type="text"
              placeholder="Your subject"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <textarea
              rows="4"
              placeholder="Your Message"
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>
            <button
              type="submit"
              className="bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-all"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
