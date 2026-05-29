import React, { useContext } from "react";
import { Context } from "../../main";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import { HiOutlineSparkles } from "react-icons/hi2";

function Footer() {
  const { isAuthorized } = useContext(Context);
  return (
    <footer className={isAuthorized ? "footerShow" : "footerHide"}>
      <div className="footer-brand">
        <span className="brand-mark">
          <HiOutlineSparkles />
        </span>
        <div className="footer-brand-text">
          <span className="brand-text">
            Hire<span className="brand-accent">Sphere</span>
          </span>
          <small>Where talent meets opportunity.</small>
        </div>
      </div>
      <div className="footer-meta">
        <span>&copy; {new Date().getFullYear()} HireSphere. All rights reserved.</span>
      </div>
      <div className="footer-socials">
        <Link to={"https://github.com/"} target="_blank" aria-label="GitHub">
          <FaGithub />
        </Link>
        <Link to={"https://twitter.com/"} target="_blank" aria-label="Twitter">
          <FaTwitter />
        </Link>
        <Link to={"https://linkedin.com/"} target="_blank" aria-label="LinkedIn">
          <FaLinkedin />
        </Link>
        <Link to={"https://instagram.com/"} target="_blank" aria-label="Instagram">
          <RiInstagramFill />
        </Link>
      </div>
    </footer>
  );
}

export default Footer;
