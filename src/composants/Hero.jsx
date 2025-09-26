import { useState, useRef } from "react"
import "./Hero.css"
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { motion } from "framer-motion";

function PrenomTexte() {
  return (
    <h1 className="PrenomTexte">
      {"Lhaissa Jérôme".split("").map((char, idx) => (
        <span className="hoverText" key={idx}>
          {char}
        </span>
      ))}
    </h1>
  );
}

function Hero(){
  const refSection = useRef(null);

    const scrollSection = () => {
    if (targetRef.current) {
      refSection.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  return (
    <>

    <div className="SectionHero">
      <div className="HeroContenu">
        <div className="HeroTextes">
          <h2>Bonjour, je m"appelle</h2> 
          <PrenomTexte />
          <p>Créer des expériences digitales simples, efficaces et esthétiques, c"est ma spécialité. Découvrez mon travail ! </p>
        </div>
          <motion.button
            className="FlechePlus"
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.95 }}>
            
            <KeyboardArrowDownIcon />
          </motion.button>
      </div>
    </div>
    </>
  );
}

export default Hero;

