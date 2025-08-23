import React from "react";
import HomeBanner from "./homeBanner/HomeBanner";
import About from "./about/About";
import WorkAndResume from "./workAndResume/WorkAndResume";
import Education from "./education/Education";

const Home = () => {
  return (
    <>
      <div className="container mx-auto">
        <HomeBanner />
        <About />
          <WorkAndResume />
        <Education />
      
      </div>
    </>
  );
};

export default Home;
