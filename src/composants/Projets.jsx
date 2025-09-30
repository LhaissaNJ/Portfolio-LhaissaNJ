import { useState } from "react";
import "./Projets.css";
import projetsData from "../data/projets.json";
import PopupProjet from "./PopupProjet.jsx"
import IconButton from "@mui/material/IconButton";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

export default function Projets() {
  const [index, setIndex] = useState(0);
  const [popupOuvert, setPopupOuvert] = useState(false);
  const projet = projetsData[index];

  const suivant = () => setIndex((i) => (i + 1) % projetsData.length);
  const precedent = () => setIndex((i) => (i - 1 + projetsData.length) % projetsData.length);

  return (
    <section id="SectionProjets">
      <IconButton className="FlecheCarrousel gauche" onClick={precedent}> 
        <ArrowBackIosNewIcon />
      </IconButton>

      <div className="CarrouselProjets">
        <div className="Slide" onClick={() => setPopupOuvert(true)}>
          <div className="ProjetBoite">{projet.titre}</div>
        </div>
      </div>

      <IconButton className="FlecheCarrousel droite" onClick={suivant}>
        <ArrowForwardIosIcon />
      </IconButton>

    {popupOuvert && (
      <PopupProjet projet={projet} onClose={() => setPopupOuvert(false)} />
    )}
    </section>
  );
}