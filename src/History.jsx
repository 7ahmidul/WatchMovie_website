import { useContext, useEffect, useState } from "react";
import { tokenContexte } from "./Routeur.jsx";
import { Link } from "react-router-dom";
import { Menu } from "./MenuBar.jsx";
import "bulma/css/bulma.min.css";

export function History() {
  const { token } = useContext(tokenContexte);
  const [episodes, setEpisodes] = useState([]);
  const [unauthorized, setUnauthorized] = useState(false);
  const [pageCourante, setPageCourante] = useState(1);
  const episodesParPage = 6;

    useEffect(() => {
        async function getEpHistory() {
            try {
                const rep = await fetch("https://tvshowdbapi.herokuapp.com/user/history", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                if (rep.status === 401) {
                    setUnauthorized(true);
                    return;
                }
                const data = await rep.json();
                setEpisodes(data);
            } catch (error) {
                setUnauthorized(true);
            }
        }
        getEpHistory();
    }, [token]);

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

    const indexDebut = (pageCourante - 1) * episodesParPage;
    const episodesAffiches = episodes.slice(indexDebut, indexDebut + episodesParPage);
    const totalPages = Math.ceil(episodes.length / episodesParPage);

  return (
    <>
    <Menu />
    <div className="container mt-5">
      <h1 className="title has-text-centered">Historique</h1>
      <div className="columns is-multiline">
        {episodesAffiches.map((ep) => (
          <div key={ep.episodeId} className="column is-4-tablet is-6-mobile">
            <div className="card">
              <Link to={`/jouerepisode/${ep.episodeId}`} aria-label={`Regarder ${ep.episodeTitle}`}>
                <div className="card-image">
                  <figure className="image is-square">
                    <img src={ep.imgURL} alt={`Image de l'épisode ${ep.episodeTitle}`} />
                  </figure>
                </div>
              </Link>
              <div className="card-content p-3 has-text-centered">
                <Link to={`/details/${ep.tvshowId}`} className="title is-6 has-text-link">
                  {ep.tvshowTitle}
                </Link>
                <p className="card-content p-3 has-text-centered has-text-link">
                  <Link to={`/seasons/${ep.seasonId}`}>Saison {ep.seasonNumber}</Link><br />
                  <Link to={`/jouerepisode/${ep.episodeId}`}>{ep.episodeNumber} - {ep.episodeTitle}</Link>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <nav className="pagination is-centered mt-4" role="navigation" aria-label="pagination">
          <button
            className="pagination-previous"
            onClick={() => setPageCourante((p) => Math.max(1, p - 1))}
            disabled={pageCourante === 1}
          >
            Précédent
          </button>
          <button
            className="pagination-next"
            onClick={() => setPageCourante((p) => Math.min(totalPages, p + 1))}
            disabled={pageCourante === totalPages}
          >
            Suivant
          </button>
          <ul className="pagination-list">
            {Array.from({ length: totalPages }).map((_, i) => (
              <li key={i}>
                <button
                  className={`pagination-link ${pageCourante === i + 1 ? "is-current" : ""}`}
                  onClick={() => setPageCourante(i + 1)}
                >
                  {i + 1}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
    </>
  );
}
