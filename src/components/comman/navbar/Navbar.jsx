import React, { useEffect, useState } from "react";
import logo from "./navbarImg/logo.png";
import { HiMiniBars3BottomRight } from "react-icons/hi2"; // Import the back button icon
import "./index.css";
import { IoArrowBack } from "react-icons/io5";

const Navbar = () => {
  const [sliderVisible, setSliderVisible] = useState(false);
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolling(true);
      } else {
        setScrolling(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleSlider = () => {
    setSliderVisible(!sliderVisible);
  };

  const handleMenuItemClick = () => {
    if (sliderVisible) {
      toggleSlider(); // Hide the mobile menu when an item is clicked
    }
  };

  return (
    <nav className=" w-[100%]">
      <div
        className={`flex w-[95%] mx-auto px-3 z-[9] ${
          scrolling ? "bg-hot-nav left-[2.5%] right-[2.5%] fixed md:rounded-b-xl" : ""
        } items-center duration-300 justify-between`}
      >
        <div className="flex cursor-pointer items-center">
          <img src={logo} className="w-[70px] md:w-[80px]" alt="" />
        </div>
        <ul
          className={`hidden md:flex ${
            scrolling ? "text-black" : "text-white"
          }  gap-8 font-semibold`}
        >
          <a
            href="#about"
            className="cursor-pointer  hover:text-yellow-500 duration-200"
          >
            About
          </a>
          <a
            href="#work"
            className="cursor-pointer hover:text-yellow-500 duration-200 "
          >
            Work
          </a>
          <a
            href="#resume"
            className="cursor-pointer hover:text-yellow-500 duration-200 "
          >
            Resume
          </a>
          <a
            href="#project"
            className="cursor-pointer hover:text-yellow-500 duration-200 "
          >
            Project
          </a>
          <a
            href="#contact"
            className="cursor-pointer hover:text-yellow-500 duration-200 "
          >
            Contact
          </a>
        </ul>
        <HiMiniBars3BottomRight
          className="text-[30px] cursor-pointer md:hidden"
          onClick={toggleSlider}
        />
      </div>
      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 bottom-0 text-white bg-mob-menu z-10  transition-all duration-300 ${
          sliderVisible ? "w-full" : "w-0"
        }`}
      >
        <div className="p-7">
          <button className="" onClick={toggleSlider}>
            <IoArrowBack className="text-[30px] mb-1 mr-1 inline" />
            <span className="text-[19px]">Back</span>
          </button>
          <ul className="px-5 gap-3 py-10 flex justify-start flex-col font-semibold">
            <li
              onClick={handleMenuItemClick}
              className="cursor-pointer hover:text-yellow-500 duration-200 "
            >
              About
            </li>
            <li
              onClick={handleMenuItemClick}
              className="cursor-pointer hover:text-yellow-500 duration-200 "
            >
              Resume
            </li>
            <li
              onClick={handleMenuItemClick}
              className="cursor-pointer hover:text-yellow-500 duration-200 "
            >
              Work
            </li>
            <li
              onClick={handleMenuItemClick}
              className="cursor-pointer hover:text-yellow-500 duration-200 "
            >
              Project
            </li>
            <li
              onClick={handleMenuItemClick}
              className="cursor-pointer hover:text-yellow-500 duration-200 "
            >
              Contact
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
