import React from "react";
import HomeBanner from "./homeBanner/HomeBanner";
import About from "./about/About";
import WorkAndResume from "./workAndResume/WorkAndResume";

const Home = () => {
  return (
    <div>
      <HomeBanner />
      <About/>
      <WorkAndResume/>
    </div>
  );
};

export default Home;
