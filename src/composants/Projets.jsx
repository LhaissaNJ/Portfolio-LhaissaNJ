import { AnimatePresence, motion, usePresenceData, wrap } from "motion/react"
import { forwardRef, useState } from "react"
import './Projets.css'

import IconButton from '@mui/material/IconButton'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

const projets = [
  { id: 1, titre: "Wasteland", description: "Description du projet 1" },
  { id: 2, titre: "Projet 2", description: "Description du projet 2" },
  { id: 3, titre: "Projet 3", description: "Description du projet 3" },
  { id: 4, titre: "Projet 4", description: "Description du projet 4" },
  { id: 5, titre: "Projet 5", description: "Description du projet 5" },
  { id: 6, titre: "Projet 6", description: "Description du projet 6" },
]

const Slide = forwardRef(function Slide({ color, projet, onClick }, ref) {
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

export default function Projets() {
  const [selectedItem, setSelectedItem] = useState(0)
  const [direction, setDirection] = useState(1)
  const [popupProjet, setPopupProjet] = useState(null)

  function setSlide(direction) {
    const nextItem = wrap(0, projets.length, selectedItem + direction)
    setSelectedItem(nextItem)
    setDirection(direction)
  }

  const color = `var(--hue-${selectedItem + 1})`

  return (
    <div className="SectionProjets">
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
            key={selectedItem}
            color={color}
            projet={projets[selectedItem]}
            onClick={() => { setPopupProjet(selectedItem)}}/>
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

