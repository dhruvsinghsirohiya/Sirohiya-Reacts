import React from "react";
import me from "./homeBannerImg/me.png";
import "./index.css";
import { Typed } from "react-typed";

const HomeBanner = () => {
  return (
    <>
      <div className="w-full h-[80vh]  pt-16 justify-between flex">
        <div className="px-8">
          <div className="text-[65px]">
            <span className="text-yellow-500 madimi-one-regular">I'm</span>{" "}
            <br /> <span className="kanit-thin">Dhruv Singh Sirohiya</span>
          </div>
          <div>
            {" "}
            <Typed
              strings={["Hello!", "Welcome to my app!", "Have a great day!"]}
              typeSpeed={40}
              backSpeed={50}
              loop
            />
          </div>
        </div>
        <img src={me} className="" alt="" />
      </div>
      {/* <div className="mt-[-80px]">
        <svg
          className="waves"
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          viewBox="0 24 150 28"
          preserveAspectRatio="none"
          shapeRendering="auto"
        >
          <defs>
            <path
              id="gentle-wave"
              d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
            />
          </defs>
          <g className="parallax">
            <use
              xlinkHref="#gentle-wave"
              x={48}
              y={0}
              fill="rgba(255,255,255,0.7"
            />
            <use
              xlinkHref="#gentle-wave"
              x={48}
              y={3}
              fill="rgba(255,255,255,0.5)"
            />
            <use
              xlinkHref="#gentle-wave"
              x={48}
              y={5}
              fill="rgba(255,255,255,0.3)"
            />
            <use xlinkHref="#gentle-wave" x={48} y={7} fill="#fff" />
          </g>
        </svg>
      </div> */}
    </>
  );
};

export default HomeBanner;
