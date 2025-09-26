import { AnimatePresence, motion, usePresenceData, wrap } from "motion/react"
import { forwardRef, useState } from "react"
import "./Projets.css"

import IconButton from "@mui/material/IconButton"
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew"
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

const projets = [
  { id: 1, titre: "Lily", 
    description:`l’aventure d’une petite fille à retrouver un ballon de couleur vive dans son monde sans couleur. 
  Lors d’une journée comme les autres, elle remarque un objet volant bien différent de ce qu’elle a
  l’habitude de voir. Ainsi, elle va parcourir un long chemin extérieur montagneux avec quelques
  forêts afin de retrouver ce ballon. Le ballon en question représentera en fait sa raison de vivre et
  lorsqu’elle le trouvera, le monde sombre et triste prendra couleur et elle trouvera enfin sa paix.`},
  { id: 2, titre: "Wasteland", description: "Description du projet 2" },
  { id: 3, titre: "Daisy", description: "Description du projet 3" },
  { id: 4, titre: "Liste de tâches", description: "Description du projet 4" },
  { id: 5, titre: "Souliers magiques", description: "Description du projet 5" },
  { id: 6, titre: "CouvreFeu", description: "Description du projet 6" },
]

const Slide = forwardRef(function Slide({ projet, onClick }, ref) {
  const direction = usePresenceData()

  return (
    <motion.div
      className="Slide"
      ref={ref}
      initial={{ opacity: 0, x: direction * 50 }}
      animate={{
        opacity: 1,
        x: 0,
        transition: {
          delay: 0.2,
          type: "spring",
          visualDuration: 0.3,
          bounce: 0.4,
        },
      }}
      exit={{ opacity: 0, x: direction * -50 }}
      onClick={onClick}
    >
      <div className="ProjetBoite">
        {projet.titre}
      </div>
    </motion.div>
  )
})

function Projets() {
  const [itemSelectionne, setitemSelectionne] = useState(0)
  const [direction, setDirection] = useState(1)
  const [popupProjet, setPopupProjet] = useState(null)

  function setSlide(direction) {
    const itemProchain = wrap(0, projets.length, itemSelectionne + direction)
    setitemSelectionne(itemProchain)
    setDirection(direction)
  }

  return (
    <div id="SectionProjets">
      <IconButton className="FlecheCarrousel gauche" 
        onClick={() => setSlide(-1)}>
        <ArrowBackIosNewIcon />
      </IconButton>

      <div className="CarrouselProjets">
        <AnimatePresence
          custom={direction}
          initial={false}
          mode="popLayout">

          <Slide
            key={itemSelectionne}
            projet={projets[itemSelectionne]}
            onClick={() => {setPopupProjet(itemSelectionne)}}/>
        </AnimatePresence>
      </div>

      <IconButton className="FlecheCarrousel droite" 
        onClick={() => setSlide(1)}>
        <ArrowForwardIosIcon />
      </IconButton>

      {popupProjet !== null && (
        <div className="Popup" 
          onClick={() => setPopupProjet(null)}>
          <div className="PopupProjet"
            onClick={e => e.stopPropagation()}>
            <div className="PopupProjetContent">
                <button
                  onClick={() => setPopupProjet(null)}>
                  <CloseRoundedIcon />
                </button>
              <div className="PopupProjetMain">
              </div>
              <div className="PopupProjetDescription">
                <h2>
                  {projets[popupProjet]?.titre}
                </h2>
                <p>
                  {projets[popupProjet]?.description}
                </p>
              </div>
            </div>
          </div>
        </div>
        )}
    </div>
  )
}

export default Projets;
