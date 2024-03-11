import React from "react";
import logo from "./navbarImg/logo.png";
import "./index.css";

const Navbar = () => {
  return (
    <nav className="bg-[#] nav-bg">
      <div className="flex items-center container mx-auto justify-between">
        <div className="flex items-center">
          <img src={logo} className="w-[70px] md:w-[80px]" alt="" />
        </div>
        <ul className="hidden md:flex gap-8  font-semibold">
          <li className="cursor-pointer hover:text-yellow-500 duration-200 drop-shadow-2xl">
            About
          </li>
          <li className="cursor-pointer hover:text-yellow-500 duration-200 drop-shadow-2xl">
            Resume
          </li>
          <li className="cursor-pointer hover:text-yellow-500 duration-200 drop-shadow-2xl">
            Work
          </li>
          <li className="cursor-pointer hover:text-yellow-500 duration-200 drop-shadow-2xl">
            Project
          </li>
          <li className="cursor-pointer hover:text-yellow-500 duration-200 drop-shadow-2xl">
            Contact
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
