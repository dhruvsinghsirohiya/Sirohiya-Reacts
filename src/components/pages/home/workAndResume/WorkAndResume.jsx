import React, { useState } from "react";
import "./index.css";
import frontendev from "./workAndResumeImg/software-developer.png";
import webdev from "./workAndResumeImg/web-design (1).png";
import backenddev from "./workAndResumeImg/web-development.png";
import webDes from "./workAndResumeImg//ux-design.png";
const WorkAndResume = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };
  const workData = [
    {
      title: "MernStack",
      logo: webdev,
      decs: "MERN stack combines MongoDB, Express.js, React.js, and Node.js to build powerful and scalable web applications. As a full-stack developer, I specialize in utilizing these technologies to create dynamic and efficient web solutions.",
    },
    {
      title: "Frontend",
      logo: frontendev,
      decs: "Frontend development involves crafting interactive user interfaces using HTML, CSS, and JavaScript. With expertise in React.js, I design and implement engaging frontend experiences that seamlessly integrate with backend systems.",
    },
    {
      title: "Backend",
      logo: backenddev,
      decs: "Backend development focuses on building the server-side logic and database interactions that power web applications. Leveraging Node.js and Express.js, I architect robust backend systems that handle data processing and API integrations efficiently.",
    },
    {
      title: "Website Design",
      logo: webDes,
      decs: "Website design is the process of creating visually appealing and intuitive layouts for web pages. With a keen eye for aesthetics and usability, I specialize in designing responsive and user-friendly websites that leave a lasting impression.",
    },
  ];

  return (
    <div className="py-10">
      <div id="work" className="flex justify-between items-center py-10 ">
        <div className="text-[40px] text-yellow-500 font-semibold">
          My Specializations & Services
        </div>
        <div
          className="work-overlay border cursor-pointer hover:border-yellow-500 ms-3 font-bold text-[18px] rounded-md px-6 py-2.5"
          onMouseEnter={toggleDropdown}
          onMouseLeave={toggleDropdown}
        >
          Resume
          {isDropdownOpen && (
            <div className="dropdown-content absolute text-[10px] text-black rounded-sm px-[6px] py-[4px] bg-yellow-100">
              Download
            </div>
          )}
        </div>
      </div>
      <div className=" flex justify-between py-4">
        {workData.map((item, index) => {
          return (
            <div
              key={index}
              className="w-[23%] cursor-pointer p-2 rounded-xl pt-7 work-overlay hover:border-yellow-500 border-2 border-white"
            >
              <img src={item.logo} alt="" className="w-[35px] mb-3" />
              <div className="text-[25px] font-semibold ">{item.title}</div>
              <p className="text-[12px]">{item.decs}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WorkAndResume;
