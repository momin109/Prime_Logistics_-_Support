import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebook,
  FaLinkedin,
  FaArrowRight,
  FaLinkedinIn,
  FaFacebookF,
} from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

import image1 from "../../assets/shamolima.png";
import image2 from "../../assets/ims_badge.jpg";
import image3 from "../../assets/opca.jpg";

const cards = [
  {
    id: 1,
    title: "Corporate Office",
    location:
      "Commercial Cove,House 56/C, Lift 6, Road 132,Gulshan 1, Dhaka 1212",
    number: [
      "+880170987898",
      "+880170987898",
      "+880170987898",
      "+880170987898",
      "+880170987898",
    ],
    email: "infoshamila@gmail.com",
  },
  {
    id: 2,
    title: "Head Office",
    location:
      "Naseem Chamber, 3rd Floor 21, Dilkusha Commercial Area,Dhaka 1000",
    number: ["+880170987898", "+880170987898"],
    email: "infoshamila@gmail.com",
  },
  {
    id: 3,
    title: "Head Office",
    location:
      "IIUC Tower, 6th Floor,9, Agrabad C/A, Sk. Mujib Road,Chattogram 4100",
    number: ["+880170987898", "+880170987898", "+880170987898"],
    email: "infoshamila@gmail.com",
  },
];

const services = [
  "Equipment Rental",
  "Door to Door Transition",
  "Power Plant Material Handling",
  "LNG Project",
  "Oil & Gas",
  "Shipping & Customs",
  "Others",
];

const support = ["Get a Quote", "Contact"];

const company = ["About", "Service", "QHSE"];

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-10 px-16">
      <div className="max-w-6xl grid grid-cols-1 md:grid-cols-[1.7fr_1fr_1fr_1fr] p-4  gap-6">
        <div className="flex justify-start">
          <div className="w-fit ">
            <div className="bg-white w-55 p-2 rounded-2xl mb-6">
              <img
                src={image1}
                alt=""
                className="block w-45 h-auto object-contain" // img small
              />
            </div>
            <p className="mb-6">
              Welcome to work with professional logistics & Project Support
              Operation along with QHSE team.
            </p>

            {/* ✅ Images in one line & small */}
            <div className="flex items-center gap-2 mt-3 mb-6">
              <img
                src={image2}
                alt=""
                className="w-24 h-auto object-contain rounded-lg"
              />
              <img
                src={image3}
                alt=""
                className="w-12 h-auto object-contain rounded-lg"
              />
            </div>

            {/* ✅ Buttons in one line */}
            <div className="flex items-center gap-3 mt-4">
              <button className="px-6 py-2 border   text-white rounded-2xl">
                Call us
              </button>
              <button className="px-6 py-2 border  text-white rounded-2xl">
                Email us
              </button>
            </div>
          </div>
        </div>

        <div>
          <h1 className="font-bold text-2xl relative inline-block mb-4">
            Company
            <span className="absolute left-0 -bottom-3 w-12  h-[4px] bg-green-700 rounded"></span>
          </h1>
          <div className="p-4 flex flex-col gap-4">
            {company.map((com, index) => (
              <div
                key={index}
                className="flex items-center gap-2 group cursor-pointer"
              >
                {/*arrow icon*/}
                <FiArrowRight className="text-green-500 opacity-0 group-hover:opacity-100 transition-all duration-300 " />
                {/**text icon */}
                <h3 className="group-hover:text-green-500 transition-colors duration-300">
                  {com}
                </h3>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h1 className="font-bold text-2xl relative inline-block mb-4">
            Support
            <span className="absolute left-0 -bottom-3 w-12  h-[4px] bg-green-700 rounded"></span>
          </h1>
          <div className="p-4 flex flex-col gap-4">
            {support.map((supp, index) => (
              <div
                key={index}
                className="flex items-center gap-2 group cursor-pointer"
              >
                {/*arrow icon*/}
                <FiArrowRight className="text-green-500 opacity-0 group-hover:opacity-100 transition-all duration-300 " />
                {/**text icon */}
                <h3 className="group-hover:text-green-500 transition-colors duration-300">
                  {supp}
                </h3>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h1 className="font-bold text-2xl relative inline-block mb-4">
            Service
            <span className="absolute left-0 -bottom-3 w-12  h-[4px] bg-green-700 rounded"></span>
          </h1>

          <div className="p-4 flex flex-col gap-4">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex items-center gap-2 group cursor-pointer"
              >
                {/*arrow icon*/}
                <FiArrowRight className="text-green-500 opacity-0 group-hover:opacity-100 transition-all duration-300 " />
                {/**text icon */}
                <h3 className="group-hover:text-green-500 transition-colors duration-300">
                  {service}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
      <hr className="border-0 h-[1px] bg-green-200" />

      {/**card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 p-3 sm:p-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="relative border border-green-200 rounded-2xl p-4 sm:p-6 shadow-md transition-all duration-500 hover:border-green-400"
          >
            {/* Title */}
            <h1 className="text-lg sm:text-2xl font-semibold mb-3 text-green-600 break-words">
              {card.title}
            </h1>

            {/* Location */}
            <div className="flex items-start gap-2 mb-2 text-sm sm:text-lg text-gray-200">
              <div className="p-1.5 sm:p-2 rounded bg-green-100/10 text-green-500 transition-all duration-300">
                <FaMapMarkerAlt className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300" />
              </div>
              <p className="break-words leading-snug">{card.location}</p>
            </div>

            {/* Phone Numbers */}
            <div className="flex items-start gap-2 mb-2 text-sm sm:text-lg text-gray-200">
              <div className="p-1.5 sm:p-2 rounded bg-green-100/10 text-green-500 transition-all duration-300">
                <FaPhoneAlt className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300" />
              </div>
              <div className="flex flex-col gap-0.5">
                {card.number.map((num, idx) => (
                  <span
                    key={idx}
                    className="relative overflow-hidden break-all before:absolute before:bottom-0 before:left-0 before:h-[1.5px] sm:before:h-[2px] before:w-0 before:bg-green-500 before:transition-all before:duration-500 hover:before:w-full"
                  >
                    {num}
                  </span>
                ))}
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-2 text-sm sm:text-lg text-gray-200">
              <div className="p-1.5 sm:p-2 rounded bg-green-100/10 text-green-500 transition-all duration-300">
                <FaEnvelope className="w-4 h-4 sm:w-6 sm:h-6 transition-transform duration-300" />
              </div>
              <p className="relative overflow-hidden break-all before:absolute before:bottom-0 before:left-0 before:h-[1.5px] sm:before:h-[2px] before:w-0 before:bg-green-500 before:transition-all before:duration-500 hover:before:w-full">
                {card.email}
              </p>
            </div>

            {/* Green top line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-green-500 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-t-2xl"></div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-col md:flex-row items-center justify-between border-t pt-6 text-center md:text-left gap-4">
        {/* Left Side */}
        <div className="flex flex-col sm:flex-col md:flex-row items-center gap-2 text-sm text-gray-300">
          <p>© 2025 Shamolima Limited</p>
          <span className="hidden md:inline">|</span>
          <h2>All rights reserved</h2>
        </div>

        {/* Right Side (Social Icons) */}
        <div className="flex items-center justify-center gap-4">
          <div className="w-9 h-9 border border-green-600 rounded-full flex items-center justify-center cursor-pointer transition hover:scale-110 hover:bg-blue-800">
            <FaFacebookF className="text-white text-sm" />
          </div>
          <div className="w-9 h-9 border border-green-600 rounded-full flex items-center justify-center cursor-pointer transition hover:scale-110 hover:bg-blue-800">
            <FaLinkedinIn className="text-white text-sm" />
          </div>
        </div>
      </div>
    </footer>
  );
}
