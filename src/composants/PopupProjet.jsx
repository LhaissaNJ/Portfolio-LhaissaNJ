import PopupProjet from "../"
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import {
  SiAdobeaftereffects,
  SiAdobephotoshop,
  SiJavascript,
  SiReact,
} from "react-icons/si";

// Dictionnaire des icônes disponibles
const iconesMap = {
  SiAdobeaftereffects: <SiAdobeaftereffects />,
  SiAdobephotoshop: <SiAdobephotoshop />,
  SiJavascript: <SiJavascript />,
  SiReact: <SiReact />,
};

export default function PopupProjet({ projet, onClose }) {
  return (
    <div className="Popup" onClick={onClose}>
      <div className="PopupProjet" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose}>
          <CloseRoundedIcon />
        </button>

        <div className="PopupProjetContenu">
          <div className="PopupProjetMain">
            {projet.media?.map((src, i) =>
              src.endsWith(".mp4") ? (
                <video key={i} src={src} controls />
              ) : (
                <img key={i} src={src} alt={`media-${i}`} />
              )
            )}
          </div>

          <div className="PopupProjetDescription">
            <h2>{projet.titre}</h2>
            <p>{projet.description}</p>
            <div className="Logiciels">
              {projet.icons?.map((key, i) => (
                <span key={i}>{iconesMap[key]}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}