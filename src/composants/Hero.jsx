import { useState, useRef } from "react"
import "./Hero.css"
import { motion } from "framer-motion";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

function PrenomTexte() {
  return (
    <h1 className="prenomTexte">
      {"Lhaissa Jérôme".split("").map((char, idx) => (
        <span className="prenomTexte_hover" key={idx}>
          {char}
        </span>
      ))}
    </h1>
  );
}

function Hero(){
    const scrollSection = () => {
    const section = document.getElementById("section_projets")
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }

  return (
    <>
    <div className="section_hero">
      <div className="hero_contenu">
        <div className="hero_textes">
          <h2>Bonjour, je m'appelle</h2> 
          <PrenomTexte />
          <p>Créer des expériences digitales simples, efficaces et esthétiques, c'est ma spécialité. Découvrez mon travail ! </p>
        </div>
          <motion.button
            className="flecheProchain"
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollSection}>
    
            <KeyboardArrowDownIcon />
          </motion.button>
      </div>
    </div>
    </>
  );
}
export default Hero;


