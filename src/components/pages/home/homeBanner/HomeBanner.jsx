import React, { useEffect, useState } from "react";
import me from "./homeBannerImg/me.jpg";
import "./index.css";

const HomeBanner = () => {
  const [text, setText] = useState("");
  const words = ["Funny Reactor", "Meme Reviewer", "Insta Reels Creator"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setText(words[index].slice(0, text.length + 1));
      if (text === words[index]) {
        clearInterval(interval);
        setTimeout(() => {
          const nextIndex = (index + 1) % words.length;
          setIndex(nextIndex);
          setText("");
        }, 2000);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [text, index, words]);

  return (
    <div className="w-full relative flex items-center justify-center h-[85vh] px-4 mt-24 md:mt-16 lg:mt-10">
      <div className="container mx-auto flex flex-col-reverse md:flex-row justify-between items-center gap-10">
        {/* Left Content */}
        <div className="z-[2] text-center md:text-left">
          <div className="flex justify-center md:justify-start">
            <div className="px-5 home-banner cursor-pointer banner-shadow duration-300 hover:border-white border-yellow-500 border py-2.5 text-sm sm:text-base rounded-full">
              Welcome to Sirohiya Reacts
            </div>
          </div>

          <div className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-[65px] font-bold leading-tight">
            <span className="text-yellow-500">I'm</span> <br />
            <span className="kanit-thin">Dhruv Singh Sirohiya</span>
          </div>

          <div className="mt-2 text-lg sm:text-xl md:text-2xl text-gray-300">
            Founder & Creator of <span className="text-yellow-500">Sirohiya Reacts</span>
          </div>

          <div className="mt-4 text-xl sm:text-2xl md:text-3xl lg:text-[35px] text-white">
            <span className="font-thin">And I’m a </span>
            <span className="text-yellow-500 font-semibold">{text}</span>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex justify-center">
          <div className="w-[220px] sm:w-[280px] md:w-[320px] lg:w-[375px] flex justify-center border-yellow-500 banner-shadow items-end overflow-hidden border-4 rounded-full hover:scale-105 transition-transform duration-300">
            <img src={me} alt="Dhruv Singh Sirohiya" className="w-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeBanner;
