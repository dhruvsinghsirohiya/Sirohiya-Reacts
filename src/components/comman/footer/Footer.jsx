import React from "react";
import "./index.css";

const Footer = () => {
  return (
    <div className="bg-gray-900 py-10 text-gray-300">
      <div className="flex flex-col items-center w-full px-4">
        {/* Branding */}
        <div className="text-yellow-500 text-3xl font-bold mb-4">
          Sirohiya Reacts
        </div>
        <p className="text-gray-400 text-center mb-6">
          Comedy • Reactions • Memes | Dhruv Singh Sirohiya
        </p>

        {/* Navigation Links */}
        <ul className="flex flex-wrap justify-center font-semibold gap-8 mb-6">
          <a href="#about" className="cursor-pointer hover:text-yellow-500 duration-200">About</a>
          <a href="#promotion" className="cursor-pointer hover:text-yellow-500 duration-200">Promotion</a>
          <a href="#contact" className="cursor-pointer hover:text-yellow-500 duration-200">Contact</a>
        </ul>

        {/* Copyright */}
        <div className="text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} Dhruv Singh Sirohiya. All rights reserved.
        </div>
      </div>
    </div>
  );
};

export default Footer;
