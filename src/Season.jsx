import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { Menu } from "./MenuBar.jsx";
import { Link } from "react-router-dom";
import { tokenContexte } from "./Routeur.jsx";
import "bulma/css/bulma.min.css";

export function Season() {
    const params = useParams();
    const { historique } = useContext(tokenContexte);
    const [seasonInfo, setSeasonInfo] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const epParPage = 8;

    useEffect(() => {
        async function getSeasonInfo() {
            const rep = await fetch(`https://tvshowdbapi.herokuapp.com/episodes?seasonId=${params.seasonId}`);
            if (rep.ok) {
                const data = await rep.json();
                setSeasonInfo(data);
            }
        }
        getSeasonInfo();
    }, [params.seasonId]);

    if (!seasonInfo) {
        return (
            <div className="has-text-centered mt-6" role="status" aria-live="polite">
                <p className="is-size-4">Chargement...</p>
            </div>
        );
    }

    const pageTotal = Math.ceil(seasonInfo.episodes.length / epParPage);
    const startIndex = (currentPage - 1) * epParPage;
    const episodeActuelle = seasonInfo.episodes.slice(startIndex, startIndex + epParPage);

    return (
        <>
        <Menu />
        <div className="container mt-5">
            <h1 className="title has-text-centered">{seasonInfo.tvshowTitle}</h1>
            <h2 className="subtitle has-text-centered">S{String(seasonInfo.seasonNumber).padStart(2, '0')}</h2>

            <div className="columns is-multiline is-mobile">
                {episodeActuelle.map((ep) => {
                    const estVisionne = historique.some(e => e.episodeId === ep.episodeId);
                    return (
                        <div key={ep.episodeId} className="column is-3-desktop is-4-tablet is-6-mobile">
                            <Link to={`/jouerepisode/${ep.episodeId}`} aria-label={`Voir les détails de ${ep.episodeId}`}>
                            <div className="card" style={{ opacity: estVisionne ? 0.4 : 1 }}>
                                <div className="card-image">
                                    <figure className="image is-4by3">
                                        <img src={ep.imgURL} alt={ep.title} />
                                    </figure>
                                </div>
                                <div className="card-content">
                                    <p className="title is-6 has-text-centered">{ep.title}</p>
                                    <p className="subtitle is-7 has-text-centered">{ep.number}</p>
                                </div>
                            </div>
                            </Link>
                        </div>
                    );
                })}
            </div>

            <nav className="pagination is-centered mt-4" role="navigation" aria-label="pagination">
                <button className="pagination-previous" onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 1}>
                    Précédent
                </button>
                <button className="pagination-next" onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage === pageTotal}>
                    Suivant
                </button>
                <ul className="pagination-list">
                    {Array.from({ length: pageTotal }, (_, i) => i + 1).map(num => (
                        <li key={num}>
                            <button
                                className={`pagination-link ${currentPage === num ? "is-current" : ""}`}
                                onClick={() => setCurrentPage(num)}
                            >
                                {num}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
        </>
    );
}