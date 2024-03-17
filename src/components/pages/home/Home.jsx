import React from "react";
import HomeBanner from "./homeBanner/HomeBanner";
import About from "./about/About";
import WorkAndResume from "./workAndResume/WorkAndResume";
import Education from "./education/Education";
import GetInTouch from "./getInTouch/GetInTouch";

const Home = () => {
  return (
    <div>
      <div className="container mx-auto">
        <HomeBanner />
        <About />
        <WorkAndResume />
        <Education />
      </div>
      <GetInTouch />
    </div>
  );
};

export default Home;
