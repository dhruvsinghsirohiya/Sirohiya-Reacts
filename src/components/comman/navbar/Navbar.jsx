import React, { useEffect, useState } from "react";
import { HiMiniBars3BottomRight } from "react-icons/hi2";
import { IoArrowBack } from "react-icons/io5";
import logo from "./navbarImg/logo.png";

const Navbar = () => {
  const [sliderVisible, setSliderVisible] = useState(false);
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolling(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="w-full fixed top-0 left-0 z-30">
      <div
        className={`flex items-center justify-between mx-auto px-6 md:px-12 py-4 transition-all duration-300 ${
          scrolling ? "bg-black/90 backdrop-blur-md shadow-md rounded-b-xl" : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-yellow-500 transition-transform hover:scale-110 duration-300">
            <img src={logo} alt="Logo" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 font-semibold text-white">
          <a href="#about" className="hover:text-yellow-400 duration-200">About</a>
          <a href="#promotion" className="hover:text-yellow-400 duration-200">Promotion</a>
          <a href="#contact" className="hover:text-yellow-400 duration-200">Contact</a>
        </ul>

        {/* Mobile Menu Button */}
        <HiMiniBars3BottomRight
          className={`text-[30px] cursor-pointer md:hidden text-white`}
          onClick={() => setSliderVisible(!sliderVisible)}
        />
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 bottom-0 bg-black text-white z-40 transform transition-transform duration-300 ${
          sliderVisible ? "translate-x-0 w-full" : "translate-x-full w-0"
        }`}
      >
        <div className="p-7">
          <button onClick={() => setSliderVisible(false)} className="flex items-center gap-2 mb-6">
            <IoArrowBack className="text-[30px]" />
            <span className="text-[19px]">Back</span>
          </button>
          <ul className="px-5 gap-6 py-5 flex flex-col font-semibold text-lg">
            <li className="cursor-pointer hover:text-yellow-400 duration-200">
              <a href="#about" onClick={() => setSliderVisible(false)}>About</a>
            </li>
            <li className="cursor-pointer hover:text-yellow-400 duration-200">
              <a href="#promotion" onClick={() => setSliderVisible(false)}>Promotion</a>
            </li>
            <li className="cursor-pointer hover:text-yellow-400 duration-200">
              <a href="#contact" onClick={() => setSliderVisible(false)}>Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
