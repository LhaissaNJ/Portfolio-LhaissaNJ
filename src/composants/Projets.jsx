import { useState, useRef } from 'react';
import './Projets.css';
import IconButton from '@mui/material/IconButton';
import Fingerprint from '@mui/icons-material/Fingerprint';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import CloseIcon from '@mui/icons-material/Close';

const projets = [
  { id: 1, titre: "Projet 1", description: "Description du projet 1" },
  { id: 2, titre: "Projet 2", description: "Description du projet 2" },
  { id: 3, titre: "Projet 3", description: "Description du projet 3" },
  { id: 4, titre: "Projet 4", description: "Description du projet 4" },
  { id: 5, titre: "Projet 5", description: "Description du projet 5" },
  { id: 6, titre: "Projet 6", description: "Description du projet 6" },
];

function Projets() {
  const [popupProjet, setPopupProjet] = useState(null);
  const carrouselRef = useRef(null);

  const handleLeft = () => {
    if (carrouselRef.current) {
      carrouselRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };
  const handleRight = () => {
    if (carrouselRef.current) {
      carrouselRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  return (
    <div className="SectionProjets">
      <IconButton className="FlecheCarrousel gauche" onClick={handleLeft}>
        <ArrowBackIosNewIcon />
      </IconButton>

      <div className="CarrouselProjets" ref={carrouselRef}>
        {projets.map((projet, idx) => (
          <div
            key={projet.id}
            className="ProjetCarte"
            onClick={() => setPopupProjet(idx)}
          >
            <div className="ProjetTitre">{projet.titre}</div>
          </div>
        ))}
      </div>
      <IconButton className="FlecheCarrousel droite" onClick={handleRight}>
        <ArrowForwardIosIcon />
      </IconButton>

      {popupProjet !== null && (
        <div className="PopupOverlay" onClick={() => setPopupProjet(null)}>
          <div className="PopupProjet" onClick={e => e.stopPropagation()}>
            <div className="PopupProjetContent">
              <div className="PopupProjetMain">
                <h2>{projets[popupProjet].titre}</h2>
              </div>
              <div className="PopupProjetDescription">
                <h3>Description</h3>
                <p>{projets[popupProjet].description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Projets;