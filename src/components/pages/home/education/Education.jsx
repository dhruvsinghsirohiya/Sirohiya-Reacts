import React from "react";
import "./index.css";

const Education = () => {
  const educationExperience = [
    {
      title: " Secondary Education",
      year: "2018-2019",
      college: " Rajasthan Board of Secondary Education",
      description: "Passed 10th from RBSE with (83%)",
    },
    {
      title: "Senior Secondary Education",
      year: "2020-2021",
      college: " Rajasthan Board of Secondary Education",
      description: "  Passed 12th from RBSE with (94%)",
    },
    {
      title: "Bachelor of Computer Application",
      year: " BCA Pursuing",
      college: "University of Rajasthan",
      description: "...",
    },
    {
      title: "Diploma in Computer Application",
      year: "2021-2023",
      college: "University of Rajasthan",
      description: "Received DCA Certificate from RU",
    },
    {
      title: "Full Stack Course",
      year: "2023",
      college: " WsCube Tech Jaipur",
      description: "Received MernStack Certificate from Wscube Tech",
    },
    {
      title: "Intership in WsCube Tech",
      year: "2023",
      college: " WsCube Tech Jaipur",
      description: "  4 month internship at WsCube Tech.",
    },
  ];
  const softwareSkills = [
    { skillName: "HTML5", skillGrowth: "90%", skillColor: "#03c04a" },
    { skillName: "CSS3", skillGrowth: "90%", skillColor: "#03c04a" },
    { skillName: "JavaScript", skillGrowth: "70%", skillColor: "#fff70d" },
    { skillName: "Bootstrap 3/4/5", skillGrowth: "80%", skillColor: "#03c04a" },
    { skillName: "React JS", skillGrowth: "90%", skillColor: "#03c04a" },
    { skillName: "Next JS", skillGrowth: "60%", skillColor: "#fff70d" },
    { skillName: "Tailwind CSS", skillGrowth: "95%", skillColor: "#03c04a" },
    { skillName: "jQuery", skillGrowth: "50%", skillColor: "#fff70d" },
    { skillName: "Git & Github", skillGrowth: "80%", skillColor: "#03c04a" },
    { skillName: "Node JS", skillGrowth: "60%", skillColor: "#fff70d" },
    { skillName: "Mongo DB", skillGrowth: "60%", skillColor: "#fff70d" },
    { skillName: "Express JS", skillGrowth: "60%", skillColor: "#fff70d" },
    {
      skillName: "Photoshop CC & CS6",
      skillGrowth: "40%",
      skillColor: "yellow",
    },
  ];
  return (
    <div id="resume" className="py-20 w-full">
      <button className="px-8 home-banner cursor-pointer banner-shadow duration-300 hover:border-white border-yellow-500 border py-2.5">
        Resume
      </button>
      <div className="flex justify-between">
        <div className="w-[45%] py-4">
          <div className="py-6 scale-100 mb-8 hover:scale-105 duration-200 cursor-pointer  text-yellow-500 text-[40px] font-semibold ">
            Education & Experience
          </div>
          {educationExperience.map((data, index) => {
            return (
              <div className="border mb-20 px-4 rounded-xl bg-gray-overlay flex justify-between items-center py-10">
                <div>
                  <div className="text-[22px] font-semibold">{data.title}</div>
                  <div className="text-gray-500 pb-1 text-[16px] pt-1">
                    {data.college}
                  </div>
                  <div className="text-[12px] text-yellow-500">
                    {data.description}
                  </div>
                </div>
                <div className="text-[16px] shadow-xl cursor-pointer font-bold hover:bg-yellow-500 duration-200 hover:text-black rounded-2xl bg-gray-800 px-3 py-1">
                  {data.year}
                </div>
              </div>
            );
          })}
        </div>
        <div className="w-[45%] py-4">
          <div className="py-6 text-yellow-500 scale-100 hover:scale-105 duration-200 cursor-pointer text-[40px] font-semibold ">
            Software Skills
          </div>
          {softwareSkills.map((item, data) => {
            return (
              <div
                key={data}
                className="border cursor-pointer px-4 mb-6 rounded-xl bg-gray-overlay   items-center py-4"
              >
                <div className="flex py-2 items-center justify-between">
                  <div className=" text-[20px]">{item.skillName}</div>
                  <div className="">{item.skillGrowth}</div>
                </div>
                <div className="w-[100%] rounded-lg overflow-hidden bg-gray-500">
                  <div
                    className={"py-1.5"}
                    style={{
                      width: item.skillGrowth,
                      backgroundColor: item.skillColor,
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Education;
