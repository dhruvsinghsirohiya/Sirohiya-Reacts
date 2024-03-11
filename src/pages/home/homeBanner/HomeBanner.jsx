import React from "react";
import me from "./homeBannerImg/me.png";
import "./index.css";

const HomeBanner = () => {
  return (
    <div className="w-full h-[80vh] pt-16 justify-between flex">
      <div className="px-8">
        <div className="text-[40px]">
          <span>I'm</span> <br /> Dhruv Singh Sirohiya
        </div>
      </div>
      <img src={me} className="" alt="" />
    </div>
  );
};

export default HomeBanner;
