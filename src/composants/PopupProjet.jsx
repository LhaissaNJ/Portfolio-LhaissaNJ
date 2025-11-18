import "./PopupProjet.css";
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import {
	SiAdobeaftereffects,
	SiAdobephotoshop,
	SiAdobeillustrator,
	SiUnity,
	SiAutodeskmaya
} from "react-icons/si";
import { PiFileCSharp } from "react-icons/pi";

const iconesMap = {
	SiAdobeaftereffects: <SiAdobeaftereffects title="After Effects" />,
	SiAdobephotoshop: <SiAdobephotoshop title="Photoshop" />,
	SiAdobeillustrator: <SiAdobeillustrator title="Illustrator" />,
	SiUnity: <SiUnity title="Unity" />,
	PiFileCSharp: <PiFileCSharp title="C# File" />,
	SiAutodeskmaya: <SiAutodeskmaya title="Autodesk Maya" />
};

export default function PopupProjet({ projet, onClose }) {
	return (
		<div className="popup" onClick={onClose} aria-modal="true">
			<div className="popup_projet" onClick={(e) => e.stopPropagation()}>
				<button onClick={onClose} aria-label="Fermer la fenêtre">
					<CloseRoundedIcon />
				</button>

				<div className="popup_projet_contenu">
					<div className="popup_projet_media">
						{projet.media?.map((src, i) =>
							src.endsWith(".mp4") ? (
								<video key={i} src={src} controls aria-label={`Vidéo du projet ${projet.titre}`} />
							) : (
								<img key={i} src={src} alt={`Illustration ${i + 1} du projet ${projet.titre}`} />
							)
						)}
					</div>

					<div className="popup_projet_details">
						<h2>{projet.titre}</h2>
						<p>{projet.description}</p>
						<div className="logiciels_icones">
							{projet.icones?.map((key, i) =>
								iconesMap[key] ? (
									<span key={i}>{iconesMap[key]}</span>
								) : null
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}