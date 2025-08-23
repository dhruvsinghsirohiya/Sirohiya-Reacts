import React from "react";
import HomeBanner from "./homeBanner/HomeBanner";
import About from "./about/About";
import WorkAndPromotion from "./workAndResume/WorkAndResume";
import SirohiyaReactsStats from "./education/Education";

const Home = () => {
  return (
    <>
      <div className="container mx-auto">
        <HomeBanner />
        <About />
        <WorkAndPromotion/>
        <SirohiyaReactsStats/>
      
      </div>
    </>
  );
};

export default Home;
