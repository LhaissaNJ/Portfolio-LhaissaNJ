import { useState } from 'react'
import './Hero.css'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { motion } from "framer-motion";

function BubbleText() {
  return (
    <h1 className="BubbleText">
      {"Lhaissa Jérôme".split("").map((char, idx) => (
        <span className="hoverText" key={idx}>
          {char}
        </span>
      ))}
    </h1>
  );
}
function Hero() {
  return (
    <>
    <div className='SectionHero'>
      {/* <nav className="Menu">
        <ul>
          <li className="MenuItem">Accueil</li>
          <li className="MenuItem">Projets</li>
          <li className="MenuItem">Contact</li>
        </ul>
      </nav> */}
      <div className='HeroContenu'>
        <div className="HeroTextes">
          <h2>Bonjour, je m'appelle</h2> 
          <BubbleText />
          <p>Créer des expériences digitales simples, efficaces et esthétiques, c'est ma spécialité. Découvrez mon travail ! </p>
        </div>
          <motion.button
            className='FlechePlus'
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

