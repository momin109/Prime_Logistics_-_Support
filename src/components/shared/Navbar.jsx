import { useState, useEffect } from "react";
import logo from "../../assets/ssl.png";
import { FiMail, FiPhone, FiMenu, FiX } from "react-icons/fi";
import { FaChevronDown } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

const menuItems = [
  { name: "Home", path: "/" },
  { name: "Service", path: "/service" },
  { name: "About", path: "/about" },
  { name: "QHSE", path: "/qhse" },
  { name: "Contact", path: "/contact" },
  { name: "Work Activities", path: "/work_activities" },
];

const Header = () => {
  const [hideTopBar, setHideTopBar] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState("Home");
  const [showExtraMenu, setShowExtraMenu] = useState(false);
  const [selectedLang, setSelectedLang] = useState({
    code: "us",
    name: "English (US)",
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let lastScroll = 0;
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      if (currentScroll > lastScroll && currentScroll > 50) {
        setHideTopBar(true);
      } else {
        setHideTopBar(false);
      }
      lastScroll = currentScroll;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLangSelect = (code, name) => {
    setSelectedLang({ code, name });
    setShowExtraMenu(false); // dropdown বন্ধ হবে
  };

  return (
    <header className="fixed w-full z-50 shadow-md bg-white pb-2">
      {/* Top Bar */}
      <div
        className={`bg-[#1EAB99] text-sm px-8 py-3 text-white transition-all duration-300 overflow-hidden flex items-center gap-6 ${
          hideTopBar ? "h-0 opacity-0" : "h-8 opacity-100"
        }`}
      >
        <div className="flex items-center gap-2">
          <FiMail className="text-lg" />
          <p>info@shamolima.com</p>
        </div>
        <div className="flex items-center gap-2">
          <FiPhone className="text-lg" />
          <p>+880-2-9552676</p>
        </div>
      </div>

      {/* Navbar */}
      <nav
        className={`flex items-center justify-between px-6 py-3 transition-all duration-300 ${
          hideTopBar ? "pt-4" : "pt-2"
        }`}
      >
        {/* Left Logo */}
        <div className="flex items-center">
          <img src={logo} alt="Logo" className="h-8 w-auto" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 relative">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setSelectedMenu(item)}
              className={`relative px-2 py-1 pt-[7px] border-b-2 border-transparent transition-all duration-500
    after:content-[''] after:absolute after:bottom-0 after:left-0 
    after:w-0 after:h-[2px] after:bg-green-600 
    hover:after:w-[70%] after:transition-all after:duration-500 
    ${selectedMenu === item ? "text-blue-600 " : "text-gray-700"}`}
            >
              {item.name}
            </NavLink>
          ))}

          {/* Language Toggle */}

          <div
            className="flex items-center cursor-pointer gap-2 border-2 border-transparent  bg-green-50  py-[7px] px-[15px] rounded-lg  hover:border-green-600 transition-all duration-200"
            onClick={() => setShowExtraMenu(!showExtraMenu)}
          >
            <img
              src={`https://flagcdn.com/w20/${selectedLang.code}.png`}
              alt="Flag"
              className="w-5 h-4 rounded-sm"
            />
            <span className="text-sm font-medium">
              {selectedLang.code.toUpperCase()}
            </span>
            <FaChevronDown className="text-green-500 text-xs" />
          </div>

          {/* Dropdown Menu */}
          {showExtraMenu && (
            <div className="absolute top-full right-0 mt-2 w-48 bg-white border  shadow-lg p-3 flex flex-col gap-2 rounded-md  z-50">
              <button
                onClick={() => handleLangSelect("us", "English (US)")}
                className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-md "
              >
                <img
                  src="https://flagcdn.com/w20/us.png"
                  alt="US"
                  className="w-5 h-4 rounded-sm"
                />
                <span>English (US)</span>
              </button>
              <button
                onClick={() => handleLangSelect("cn", "中文 (Chinese)")}
                className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-md"
              >
                <img
                  src="https://flagcdn.com/w20/cn.png"
                  alt="China"
                  className="w-5 h-4 rounded-sm"
                />
                <span>中文 (Chinese)</span>
              </button>
              <button
                onClick={() => handleLangSelect("jp", "日本語 (Japanese)")}
                className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-md"
              >
                <img
                  src="https://flagcdn.com/w20/jp.png"
                  alt="Japan"
                  className="w-5 h-4 rounded-sm"
                />
                <span>日本語 (Japanese)</span>
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? (
              <FiX className="text-2xl text-gray-700" />
            ) : (
              <FiMenu className="text-2xl text-gray-700" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;

// // src/components/Header.jsx
// import { useState, useEffect } from "react";
// import logo from "../../assets/ssl.png";
// import { FiMail, FiPhone, FiMenu, FiX } from "react-icons/fi";

// const menuItems = [
//   "Home",
//   "Services",
//   "About",
//   "QHSE",
//   "Contact",
//   "Work Activities",
// ];

// const Header = () => {
//   const [hideTopBar, setHideTopBar] = useState(false);
//   const [selectedMenu, setSelectedMenu] = useState("Home");
//   const [showExtraMenu, setShowExtraMenu] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   useEffect(() => {
//     let lastScroll = 0;
//     const handleScroll = () => {
//       const currentScroll = window.scrollY;
//       if (currentScroll > lastScroll && currentScroll > 50) {
//         setHideTopBar(true);
//       } else {
//         setHideTopBar(false);
//       }
//       lastScroll = currentScroll;
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <header className="fixed w-full z-50 shadow-md bg-white">
//       {/* Top Bar */}
//       <div
//         className={`bg-[#1EAB99] text-sm px-8 py-3 text-white transition-all duration-300 overflow-hidden flex items-center gap-6 ${
//           hideTopBar ? "h-0 opacity-0" : "h-8 opacity-100"
//         }`}
//       >
//         <div className="flex items-center gap-2">
//           <FiMail className="text-lg" />
//           <p>info@shamolima.com</p>
//         </div>
//         <div className="flex items-center gap-2">
//           <FiPhone className="text-lg" />
//           <p>+880-2-9552676</p>
//         </div>
//       </div>

//       {/* Navbar */}
//       <nav
//         className={`flex items-center justify-between px-6 py-6 transition-all duration-300 ${
//           hideTopBar ? "pt-2" : "pt-4"
//         }`}
//       >
//         {/* Left Logo */}
//         <div className="flex items-center">
//           <img src={logo} alt="Logo" className="h-8 w-auto" />
//         </div>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex items-center gap-6 relative">
//           {menuItems.map((item) => (
//             <button
//               key={item}
//               onClick={() => setSelectedMenu(item)}
//               className={`relative px-2 py-1 ${
//                 selectedMenu === item
//                   ? "text-blue-600 font-semibold"
//                   : "text-gray-700"
//               }`}
//             >
//               {item}
//             </button>
//           ))}

//           {/* Language Toggle */}
//           <div
//             className="flex items-center cursor-pointer"
//             onClick={() => setShowExtraMenu(!showExtraMenu)}
//           >
//             <span className="text-sm font-medium">EN</span>
//           </div>

//           {/* Extra Menu on Click */}
//           {showExtraMenu && (
//             <div className="absolute top-full right-0 mt-2 w-48 bg-white border shadow-lg p-3 flex flex-col gap-2 rounded-md">
//               <button className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-md">
//                 <img
//                   src="https://flagcdn.com/w20/us.png"
//                   alt="US Flag"
//                   className="w-5 h-4 rounded-sm"
//                 />
//                 <span>English (US)</span>
//               </button>
//               <button className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-md">
//                 <img
//                   src="https://flagcdn.com/w20/cn.png"
//                   alt="China Flag"
//                   className="w-5 h-4 rounded-sm"
//                 />
//                 <span>中文 (Chinese)</span>
//               </button>
//               <button className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-md">
//                 <img
//                   src="https://flagcdn.com/w20/jp.png"
//                   alt="Japan Flag"
//                   className="w-5 h-4 rounded-sm"
//                 />
//                 <span>日本語 (Japanese)</span>
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Mobile Menu Button */}
//         <div className="md:hidden flex items-center">
//           <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
//             {mobileMenuOpen ? (
//               <FiX className="text-2xl text-gray-700" />
//             ) : (
//               <FiMenu className="text-2xl text-gray-700" />
//             )}
//           </button>
//         </div>
//       </nav>

//       {/* Mobile Drawer Menu */}
//       <div
//         className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 md:hidden flex flex-col ${
//           mobileMenuOpen ? "translate-x-0" : "translate-x-full"
//         }`}
//       >
//         {/* Close Button */}
//         <div className="flex justify-between items-center px-6 py-4 border-b">
//           <img src={logo} alt="Logo" className="h-8" />
//           <FiX
//             className="text-2xl text-gray-700 cursor-pointer"
//             onClick={() => setMobileMenuOpen(false)}
//           />
//         </div>

//         {/* Menu Items */}
//         <div className="flex flex-col gap-4 p-6">
//           {menuItems.map((item) => (
//             <button
//               key={item}
//               onClick={() => {
//                 setSelectedMenu(item);
//                 setMobileMenuOpen(false);
//               }}
//               className={`text-left ${
//                 selectedMenu === item
//                   ? "text-blue-600 font-semibold"
//                   : "text-gray-700"
//               }`}
//             >
//               {item}
//             </button>
//           ))}
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;
