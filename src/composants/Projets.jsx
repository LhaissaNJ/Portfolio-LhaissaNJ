import { useState } from "react";
import "./Projets.css";
import projetsData from "../data/projets.json";
import PopupProjet from "./PopupProjet.jsx";
import { motion } from "framer-motion";

function Projets() {
	const [index, setIndex] = useState(0);
	const [popupOuvert, setPopupOuvert] = useState(false);

	const ouvrirPopup = (i) => {
		setIndex(i);
		setPopupOuvert(true);
	};

	return (
		<section id="section_projets" className="section_projets">
			<div className="projets_contenu">
					{projetsData.length > 0 ? (
						projetsData.map((projet, i) => (
							<motion.div key={projet.id} onClick={() => ouvrirPopup(i)} className="projet_item">
								<h3>{projet.titre}</h3>
							</motion.div>
						))
					) : (
						<p>Aucun projet disponible</p>
					)}
			</div>

			{popupOuvert && (
				<PopupProjet projet={projetsData[index]} onClose={() => setPopupOuvert(false)} />
			)}
		</section>
	);
}

export default Projets;