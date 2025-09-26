import { useState } from "react"
import "./Footer.css"
import { FaBehance, FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "motion/react";

function Footer() {
  return (
    <>
    <div className="SectionFooter">
      <div className="InfosContact">
        <h2>Contact</h2>
        <p>Email: Lhaissa24@gmail.com</p>
      </div>
      <div className="Sociaux">
        <a href="https://www.linkedin.com/in/lha%C3%AFssa-nomie-j%C3%A9r%C3%B4me-571839264/">
          <FaLinkedin 
            style={{ fontSize: 60 }}/>
        </a>
        <a href="https://www.behance.net/lhassanomiejrme">
          <FaBehance 
            style={{ fontSize: 60 }}/>
        </a>
        <a href="https://github.com/LhaissaNJ">
          <FaGithub style={{ fontSize: 60 }} />
        </a>
      </div>
    </div>
    </>
  );
}

export default Footer;

