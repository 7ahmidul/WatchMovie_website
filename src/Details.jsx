import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "bulma/css/bulma.min.css";

export function Details() {
    const params = useParams();
    const [detailsTvshow, setDetailsTvshow] = useState(null);

    useEffect(() => {
        async function getDetailsTvshow() {
            const rep = await fetch(`https://tvshowdbapi.herokuapp.com/tvshow?tvshowId=${params.tvshowId}`);
            if (rep.ok) {
                const data = await rep.json();
                setDetailsTvshow(data);
            }
        }
        getDetailsTvshow();
    }, [params.tvshowId]);

    if (!detailsTvshow) {
        return (
            <div className="has-text-centered mt-6" role="status" aria-live="polite">
                <p className="is-size-4">Chargement...</p>
            </div>
        );
    }

    return (
        <main className="container mt-5" role="main">
            <div className="columns is-vcentered">
                <div className="column is-5">
                    <figure className="image is-4by5">
                        <img src={detailsTvshow.imgURL} alt={`Affiche de ${detailsTvshow.title}`} />
                    </figure>
                </div>
                <div className="column is-7">
                    <h1 className="title">{detailsTvshow.title}</h1>
                    <div>
                        <h3 className="subtitle">{detailsTvshow.year}</h3>
                        <h3 className="subtitle">
                            {detailsTvshow.episodeCount} episodes
                            <span style={{ marginLeft: "88px" }}>{detailsTvshow.tvParentalGuideline}</span>
                            <span style={{ marginLeft: "88px" }}>{detailsTvshow.genres.map((genre) => genre.name).join(", ")}</span>
                        </h3>
                        <h3 className="subtitle">
                            Studio
                            <span style={{ marginLeft: "136px" }}>{detailsTvshow.studio.name}</span>
                        </h3>
                        <p>{detailsTvshow.plot}</p>
                        <audio controls src={detailsTvshow.audioURL} title="Audio d'extrait" className="mt-3">
                            Le lecteur audio n'est pas pris en charge par votre navigateur.
                        </audio>
                    </div>
                </div>
            </div>

            {detailsTvshow.roles && detailsTvshow.roles.length > 0 && (
                <section role="region" aria-label="Liste des acteurs et actrices">
                    <h2 className="title is-4 mt-6">Acteurs et actrices</h2>
                    <div style={{ overflowX: "auto", display: "flex", paddingBottom: "1rem", scrollbarHeight: "20px" }} role="list">
                        {detailsTvshow.roles.map((actor) => (
                            <div
                                key={actor.roleId}
                                className="card mx-2"
                                style={{ minWidth: "150px", maxWidth: "180px" }}
                                role="listitem"
                            >
                                <div className="card-image">
                                    <figure className="image is-square">
                                        <img src={actor.imgURL} alt={`Photo de ${actor.name}`} />
                                    </figure>
                                </div>
                                <div className="card-content p-2">
                                    <p className="title is-6 has-text-centered">{actor.name}</p>
                                    <p className="subtitle is-7 has-text-centered">{actor.character}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {detailsTvshow.seasons && detailsTvshow.seasons.length > 1 && (
                <section role="region" aria-label="Autres saisons">
                    <h2 className="title is-4 mt-6">Autres saisons</h2>
                    <div style={{ overflowX: "auto", display: "flex", paddingBottom: "1rem" }} role="list">
                        {detailsTvshow.seasons.map((season) => (
                            <div
                                key={season.seasonId}
                                className="card mx-3"
                                style={{
                                    minWidth: "220px",
                                    maxWidth: "240px",
                                    height: "100%",
                                }}
                                role="listitem"
                            >
                                <div className="card-image">
                                    <figure className="image is-3by4">
                                        <img src={season.imgURL} alt={`Image de la saison ${season.number}`} />
                                    </figure>
                                </div>
                                <div className="card-content p-3">
                                    <p className="title is-5 has-text-centered">Saison {season.number}</p>
                                    <p className="subtitle is-6 has-text-centered">
                                        {season.episodeCount} épisodes
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </main>
    );
}
