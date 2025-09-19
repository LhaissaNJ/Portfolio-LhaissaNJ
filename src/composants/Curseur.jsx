import { useEffect, useRef, useState } from "react";
import "./Curseur.css";

function Curseur() {
  const refCurseur = useRef(null);
  const [estPointeur, setEstPointeur] = useState(false);
  const [estClique, setEstClique] = useState(false);

  useEffect(() => {
    const deplacerCurseur = (e) => {
      if (refCurseur.current) {
        refCurseur.current.style.left = e.clientX + "px";
        refCurseur.current.style.top = e.clientY + "px";
      }
    };

    const gererPointeur = (e) => {
      let el = e.target;
      let pointeur = false;
      while (el) {
        if (window.getComputedStyle(el).cursor === "pointer") {
          pointeur = true;
          break;
        }
        el = el.parentElement;
      }
      setEstPointeur(pointeur);
    };

    const gererAppui = () => setEstClique(true);
    const gererRelache = () => setEstClique(false);

    document.addEventListener("mousemove", deplacerCurseur);
    document.addEventListener("mouseover", gererPointeur);
    document.addEventListener("mousedown", gererAppui);
    document.addEventListener("mouseup", gererRelache);

    return () => {
      document.removeEventListener("mousemove", deplacerCurseur);
      document.removeEventListener("mouseover", gererPointeur);
      document.removeEventListener("mousedown", gererAppui);
      document.removeEventListener("mouseup", gererRelache);
    };
  }, []);

  return (
    <div
      ref={refCurseur}
      className={`curseur${estPointeur ? " pointeur" : ""}${estClique ? " clique" : ""}`}
    />
  );
}

export default Curseur;