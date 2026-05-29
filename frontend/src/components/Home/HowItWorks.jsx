import React from "react";
import { FaUserPlus } from "react-icons/fa";
import { MdFindInPage } from "react-icons/md";
import { IoMdSend } from "react-icons/io";

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      step: "Step 01",
      title: "Create your account",
      desc: "Sign up in seconds as a job seeker or employer. Build a profile that puts your strengths front and center.",
      icon: <FaUserPlus />,
    },
    {
      id: 2,
      step: "Step 02",
      title: "Find or post a job",
      desc: "Browse curated openings or post a role and reach a vibrant community of skilled professionals.",
      icon: <MdFindInPage />,
    },
    {
      id: 3,
      step: "Step 03",
      title: "Apply & get hired",
      desc: "Apply with one click, track applications in real-time, and connect with employers ready to hire.",
      icon: <IoMdSend />,
    },
  ];

  return (
    <div className="howitworks">
      <div className="container">
        <span className="section-eyebrow">How it works</span>
        <h3>Three simple steps to your next opportunity</h3>
        <p className="section-sub">
          We built HireSphere to make hiring and getting hired feel effortless.
          Here's how to get started.
        </p>
        <div className="banner">
          {steps.map((s) => (
            <div className="card" key={s.id}>
              <div className="icon-wrap">{s.icon}</div>
              <span className="step">{s.step}</span>
              <h5>{s.title}</h5>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
