import { useState } from "react"
import "./Footer.css"
import { FaBehance, FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <>
    <div className="section_footer">
        <div className="info_contact">
            <h2>Contact</h2>
            <p>Email: Lhaissa24@gmail.com</p>
        </div>

        {/* Médias sociaux */}
        <div className="sociaux">
            <a href="https://www.linkedin.com/in/lha%C3%AFssa-nomie-j%C3%A9r%C3%B4me-571839264/">
                <FaLinkedin style={{ fontSize: 60 }}/>
            </a>
            <a href="https://www.behance.net/lhassanomiejrme">
                <FaBehance style={{ fontSize: 60 }}/>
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

