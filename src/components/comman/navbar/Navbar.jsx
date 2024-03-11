import React, { useState } from "react";
import logo from "./navbarImg/logo.png";
import { HiMiniBars3BottomRight } from "react-icons/hi2"; // Import the back button icon
import "./index.css";
import { IoArrowBack } from "react-icons/io5";

const Navbar = () => {
  const [sliderVisible, setSliderVisible] = useState(false);

  const toggleSlider = () => {
    setSliderVisible(!sliderVisible);
  };

  const handleMenuItemClick = () => {
    if (sliderVisible) {
      toggleSlider(); // Hide the mobile menu when an item is clicked
    }
  };

  return (
    <nav className="w-full nav-bg">
      <div className="flex pe-2 md:pe-0 items-center container mx-auto justify-between">
        <div className="flex cursor-pointer items-center">
          <img src={logo} className="w-[70px] md:w-[80px]" alt="" />
        </div>
        <ul className="hidden md:flex gap-8 font-semibold">
          <li className="cursor-pointer hover-effect hover:text-yellow-500 duration-200 shadow-lg">
            About
          </li>
          <li className="cursor-pointer hover-effect hover:text-yellow-500 duration-200 shadow-lg">
            Resume
          </li>
          <li className="cursor-pointer hover-effect hover:text-yellow-500 duration-200 shadow-lg">
            Work
          </li>
          <li className="cursor-pointer hover-effect hover:text-yellow-500 duration-200 shadow-lg">
            Project
          </li>
          <li className="cursor-pointer hover-effect hover:text-yellow-500 duration-200 shadow-lg">
            Contact
          </li>
        </ul>
        <HiMiniBars3BottomRight
          className="text-[30px] cursor-pointer md:hidden"
          onClick={toggleSlider}
        />
      </div>
      {/* Mobile Menu */}
      <div className={`fixed top-0 right-0 bottom-0 text-white bg-mob-menu z-10  transition-all duration-300 ${sliderVisible ? "w-full" : "w-0"}`}>
  <div className="p-7">
    <button className="" onClick={toggleSlider}>
      <IoArrowBack className="text-[30px] mb-1 mr-1 inline" />
      <span className="text-[19px]">Back</span>
    </button>
    <ul className="px-5 gap-3 py-10 flex justify-start flex-col font-semibold">
      <li onClick={handleMenuItemClick} className="cursor-pointer hover-effect hover:text-yellow-500 duration-200 shadow-lg">
        About
      </li>
      <li onClick={handleMenuItemClick} className="cursor-pointer hover-effect hover:text-yellow-500 duration-200 shadow-lg">
        Resume
      </li>
      <li onClick={handleMenuItemClick} className="cursor-pointer hover-effect hover:text-yellow-500 duration-200 shadow-lg">
        Work
      </li>
      <li onClick={handleMenuItemClick} className="cursor-pointer hover-effect hover:text-yellow-500 duration-200 shadow-lg">
        Project
      </li>
      <li onClick={handleMenuItemClick} className="cursor-pointer hover-effect hover:text-yellow-500 duration-200 shadow-lg">
        Contact
      </li>
    </ul>
  </div>
</div>

    </nav>
  );
};

export default Navbar;
