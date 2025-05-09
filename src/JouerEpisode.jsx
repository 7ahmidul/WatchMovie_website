import { useParams, Link } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { tokenContexte } from "./Routeur.jsx";
import { Menu } from "./MenuBar.jsx";
import "bulma/css/bulma.min.css";

export function JouerEpisode() {
  const params = useParams();
  const { token, setHistorique } = useContext(tokenContexte);
  const [viewEpInfo, setViewEpInfo] = useState(null);
  const [unauthorized, setUnauthorized] = useState(false);

  useEffect(() => {
    async function getViewEpInfo() {
      try {
        const rep = await fetch(
          `https://tvshowdbapi.herokuapp.com/viewepisode?episodeId=${params.episodeId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (rep.status === 401) {
          setUnauthorized(true);
          return;
        }

        if (rep.ok) {
          const data = await rep.json();
          setViewEpInfo(data);
          // Mettre à jour l'historique après visionnement
          const histoRep = await fetch("https://tvshowdbapi.herokuapp.com/user/history", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          if (histoRep.ok) {
            const histoData = await histoRep.json();
            setHistorique(histoData);
          }
        }
      } catch (err) {
        setUnauthorized(true);
      }
    }

    getViewEpInfo();
  }, [params.episodeId, token, setHistorique]);

  if (unauthorized) {
    return (
      <div className="section has-text-centered">
        <div
          className="notification is-danger"
          role="alert"
          aria-live="assertive"
        >
          <p className="is-size-5 has-text-weight-bold">
            Vous devez être connecté pour accéder à cette page.
          </p>
          <Link to="/login" className="is-link">
            Se connecter
          </Link>
        </div>
      </div>
    );
  }

  if (!viewEpInfo) {
    return (
      <div className="has-text-centered mt-6" role="status" aria-live="polite">
        <p className="is-size-4">Chargement...</p>
      </div>
    );
  }

  return (
    <>
      <Menu />
      <div className="container mt-5">
        <div className="columns is-centered">
          <div className="column is-10">
            <video controls width="100%">
              <source src={viewEpInfo.videoURL} type="video/mp4" />
              Votre navigateur ne supporte pas la lecture vidéo.
            </video>
          </div>
        </div>
      </div>
    </>
  );
}