import { AnimatePresence, motion, usePresenceData, wrap } from "motion/react"
import { forwardRef, useState } from "react"
import './Projets.css'

import IconButton from '@mui/material/IconButton'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'

const projets = [
  { id: 1, titre: "Wasteland", description: "Description du projet 1" },
  { id: 2, titre: "Projet 2", description: "Description du projet 2" },
  { id: 3, titre: "Projet 3", description: "Description du projet 3" },
  { id: 4, titre: "Projet 4", description: "Description du projet 4" },
  { id: 5, titre: "Projet 5", description: "Description du projet 5" },
  { id: 6, titre: "Projet 6", description: "Description du projet 6" },
]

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
      <IconButton
        className="FlecheCarrousel gauche"
        onClick={() => setSlide(-1)}
        style={{ backgroundColor: color }}>
            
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
          onClick={() => {
            console.log('🎯 Project clicked:', selectedItem, projets[selectedItem].titre);
            setPopupProjet(selectedItem);
          }}/>
        </AnimatePresence>
      </div>

      <IconButton
        className="FlecheCarrousel droite"
        onClick={() => setSlide(1)}
        style={{ backgroundColor: color }}>
        <ArrowForwardIosIcon />
      </IconButton>


      {popupProjet !== null && (
        <div
          className="PopupOverlay"
          onClick={() => setPopupProjet(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'fadeInPopup 0.3s ease-out'
          }}
        >
          <div
            className="PopupProjet"
            onClick={e => e.stopPropagation()}
            style={{
              border: '2px solid var(--bleuAccent)',
              background: '#fff',
              borderRadius: '20px',
              padding: '2rem',
              width: '60vw',
              maxWidth: '600px',
              maxHeight: '90vh',
              position: 'relative',
              animation: 'popupGrow 0.3s ease-out',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
            }}
          >
            <div className="PopupProjetContent">
              <div className="PopupProjetMain">
                <h2 style={{ margin: 0, color: 'var(--bleuAccent)', textAlign: 'center' }}>
                  {projets[popupProjet]?.titre || 'Projet'}
                </h2>
                <button
                  onClick={() => setPopupProjet(null)}
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'none',
                    border: 'none',
                    fontSize: '1.5rem',
                    cursor: 'pointer',
                    color: 'var(--bleuAccent)',
                    width: '30px',
                    height: '30px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  ×
                </button>
              </div>
              <div className="PopupProjetDescription">
                <h3 style={{ marginTop: 0, color: 'white' }}>Description</h3>
                <p style={{ color: 'white', lineHeight: '1.6' }}>
                  {projets[popupProjet]?.description || 'Aucune description disponible'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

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