import React from "react";
import { Link } from "react-router-dom";
import {
  FaBuilding,
  FaSuitcase,
  FaUsers,
  FaUserPlus,
  FaArrowRight,
} from "react-icons/fa";

const HeroSection = () => {
  const details = [
    {
      id: 1,
      title: "1,23,441",
      subTitle: "Live Jobs",
      icon: <FaSuitcase />,
    },
    {
      id: 2,
      title: "91,220",
      subTitle: "Companies",
      icon: <FaBuilding />,
    },
    {
      id: 3,
      title: "2,34,200",
      subTitle: "Job Seekers",
      icon: <FaUsers />,
    },
    {
      id: 4,
      title: "1,03,761",
      subTitle: "Employers",
      icon: <FaUserPlus />,
    },
  ];
  return (
    <div className="heroSection">
      <div className="container">
        <div className="title">
          <span className="eyebrow">
            <span className="dot"></span>
            Trusted by top teams worldwide
          </span>
          <h1>
            Land your <span className="accent">dream role</span>,
          </h1>
          <h1>faster than ever.</h1>
          <p>
            HireSphere connects ambitious talent with leading companies. Discover
            roles tailored to your skills, apply in one click, and track every
            application — all in one beautiful workspace.
          </p>
          <div className="cta">
            <Link to={"/job/getall"} className="primary">
              Browse Jobs <FaArrowRight />
            </Link>
            <Link to={"/job/post"} className="secondary">
              Post a Job
            </Link>
          </div>
        </div>
        <div className="image">
          <img src="/heroS.jpg" alt="hero" />
        </div>
      </div>
      <div className="details">
        {details.map((element) => {
          return (
            <div className="card" key={element.id}>
              <div className="icon">{element.icon}</div>
              <div className="content">
                <p>{element.title}</p>
                <p>{element.subTitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HeroSection;
